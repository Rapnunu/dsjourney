import "server-only";

import { NextResponse } from "next/server";
import { NotFoundError } from "@/lib/api/not-found-error";
import { InvalidJsonBodyError } from "@/lib/api/parse-json";
import { UnauthorizedError } from "@/lib/auth/require-user";

export function jsonData<T>(data: T, status = 200): NextResponse {
  return NextResponse.json({ data }, { status });
}

export function jsonOk(status = 200): NextResponse {
  return NextResponse.json({ ok: true }, { status });
}

export function jsonError(
  message: string,
  status: number,
  headers?: HeadersInit,
): NextResponse {
  return NextResponse.json({ error: message }, { status, headers });
}

export function validationErrorResponse(result: {
  error: string;
  status?: number;
}): NextResponse {
  return jsonError(result.error, result.status ?? 400);
}

/** Logs a failure without the query or its parameters, which can hold user data. */
function logRouteError(error: unknown, fallback: string): void {
  const cause = error instanceof Error ? (error.cause ?? error) : error;
  const name = cause instanceof Error ? cause.name : typeof cause;
  const code =
    typeof cause === "object" && cause !== null && "code" in cause
      ? String(cause.code)
      : "none";

  console.error(`[api] ${fallback} (${name}, code: ${code})`);
}

/**
 * Maps known errors to safe responses. Anything unexpected returns only the
 * fallback text, so database details never reach the browser.
 */
export function handleRouteError(
  error: unknown,
  fallback: string,
): NextResponse {
  if (error instanceof InvalidJsonBodyError) {
    return jsonError(error.message, 400);
  }

  if (error instanceof UnauthorizedError) {
    return jsonError("Authentication required.", 401);
  }

  if (error instanceof NotFoundError) {
    return jsonError(error.message, 404);
  }

  logRouteError(error, fallback);
  return jsonError(fallback, 500);
}
