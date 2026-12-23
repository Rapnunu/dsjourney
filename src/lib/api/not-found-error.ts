import "server-only";

/** Thrown when a row does not exist for the signed-in user. */
export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotFoundError";
  }
}
