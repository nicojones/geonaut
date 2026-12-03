
export interface IGetSelfiesOptions {
  // No viewer id here: the db functions read it from the cookie (`getViewerId`), never from the caller.
  /**
   * @default 0
   */
  userId?: number;
  /**
   * @default 0
   */
  skip?: number;
  /**
   * The number of results
   * @default 10
   */
  limit?: number;
}
