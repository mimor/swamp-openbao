/**
 * Looks into a raft snapshot while it is being stored. OpenBao sends the
 * archive after it has answered 200, so one that broke off half way can only be
 * told by what is in it: its last file, SHA256SUMS.sealed.
 *
 * @module
 */

const LAST = "SHA256SUMS.sealed";
const BLOCK = 512;

/** Gives exact amounts of bytes from a stream. */
class Bytes {
  private held = new Uint8Array(0);
  constructor(
    private readonly reader: ReadableStreamDefaultReader<Uint8Array>,
  ) {}

  private async more(): Promise<boolean> {
    const { done, value } = await this.reader.read();
    if (done) return false;
    const joined = new Uint8Array(this.held.length + value.length);
    joined.set(this.held);
    joined.set(value, this.held.length);
    this.held = joined;
    return true;
  }

  async take(count: number): Promise<Uint8Array | undefined> {
    while (this.held.length < count) if (!await this.more()) return undefined;
    const taken = this.held.slice(0, count);
    this.held = this.held.slice(count);
    return taken;
  }

  /** Passes over bytes without keeping them; false when there are too few. */
  async skip(count: number): Promise<boolean> {
    let left = count;
    while (left > this.held.length) {
      left -= this.held.length;
      this.held = new Uint8Array(0);
      if (!await this.more()) return false;
    }
    this.held = this.held.slice(left);
    return true;
  }
}

const text = (bytes: Uint8Array) =>
  new TextDecoder().decode(bytes).split("\0")[0];

/** A size in a header: octal, or binary where octal is too short. */
function sizeOf(field: Uint8Array): number {
  if (field[0] & 0x80) {
    return field.slice(1).reduce((sum, byte) => sum * 256 + byte, 0);
  }
  return parseInt(text(field).trim() || "0", 8);
}

/** Whether a tar archive holds the last file of a snapshot, with content. */
async function whole(tar: ReadableStream<Uint8Array>): Promise<boolean> {
  const bytes = new Bytes(tar.getReader());
  // A header of its own may give the size of the file after it.
  let given: number | undefined;
  while (true) {
    const header = await bytes.take(BLOCK);
    if (!header || header.every((byte) => byte === 0)) return false;
    const kind = String.fromCharCode(header[156]);
    const size = given ?? sizeOf(header.slice(124, 136));
    given = undefined;
    const padded = Math.ceil(size / BLOCK) * BLOCK;
    if (!Number.isSafeInteger(padded)) return false;
    if (kind === "x") {
      const records = await bytes.take(padded);
      if (!records) return false;
      const found = /^\d+ size=(\d+)$/m.exec(
        new TextDecoder().decode(records.slice(0, size)),
      );
      if (found) given = Number(found[1]);
    } else if (text(header.slice(0, 100)) === LAST) {
      return size > 0 && await bytes.skip(size);
    } else if (!await bytes.skip(padded)) return false;
  }
}

/** Passes a snapshot on, and fails at its end when it is not whole. */
export function checked(
  snapshot: ReadableStream<Uint8Array>,
): ReadableStream<Uint8Array> {
  const gunzip = new DecompressionStream("gzip");
  const writer = gunzip.writable.getWriter();
  // What cannot be unpacked is not whole. The rest is still read to its end,
  // so that the unpacking never holds up the storing.
  const verdict = (async () => {
    const [look, rest] = gunzip.readable.tee();
    const drained = rest.pipeTo(new WritableStream()).catch(() => {});
    const found = await whole(look).catch(() => false);
    await drained;
    return found;
  })();
  return snapshot.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      async transform(chunk, controller) {
        controller.enqueue(chunk);
        await writer.write(chunk.slice()).catch(() => {});
      },
      async flush() {
        await writer.close().catch(() => {});
        if (!await verdict) {
          throw new Error(
            "the snapshot is not whole: it broke off on the server or on the way. Do not keep it as a backup",
          );
        }
      },
    }),
  );
}
