/**
 * The shape of spec/catalogue.json.
 *
 * @module
 */

/** One parameter of an operation. */
export interface Param {
  name: string;
  /** string, integer, number, boolean, array, object, duration or any. */
  type: string;
  required: boolean;
  description: string;
  /** Whether OpenBao's own description of the operation lacks it. */
  undeclared?: boolean;
  /** What an array holds, when the OpenAPI document says. */
  items?: string;
}

/** One documented operation. */
export interface Operation {
  /** The page of the documentation, without its extension. */
  page: string;
  title: string;
  verb: string;
  /** The path as documented, always with a leading slash. */
  path: string;
  pathParams: Param[];
  query: Param[];
  body: Param[];
  /** Whether it is a list, asked for with GET and ?list=true. */
  listed?: boolean;
  /** Whether the OpenAPI document knows the operation. */
  inSpec: boolean;
  operationId?: string;
  unauthenticated: boolean;
  /** Fields of the answer, from the sample or the OpenAPI document. */
  answer: string[];
}
