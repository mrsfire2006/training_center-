import { ServerResult, type Result } from "@training-center/shared";
import type { PostgresError } from "postgres";

function isPostgresError(error: unknown): error is PostgresError {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof error.code === "string"
  );
}

function getPostgresError(error: unknown): PostgresError | null {
  const visited = new Set<unknown>();
  let current: unknown = error;

  for (let i = 0; i < 5 && current; i++) {
    if (typeof current !== "object" || visited.has(current)) {
      break;
    }

    visited.add(current);

    if (isPostgresError(current)) {
      return current;
    }

    current = "cause" in current ? current.cause : null;
  }

  return null;
}

export function handleDatabaseError(error: unknown): Result<never> {
  const dbError = getPostgresError(error);

  if (!dbError) {
    console.error("Unexpected database error:", error);

    return ServerResult.failure(
      "An unexpected database error occurred",
      500,
    );
  }

  switch (dbError.code) {
    case "23505":
      return ServerResult.failure(
        dbError.constraint_name
          ? `The value already exists (${dbError.constraint_name})`
          : "A record with these values already exists",
        409,
      );

    case "23503":
      return ServerResult.failure(
        "The related record does not exist or is still referenced",
        409,
      );

    case "23502":
      return ServerResult.failure(
        "A required field is missing",
        400,
      );

    case "23514":
      return ServerResult.failure(
        "The provided data violates a database constraint",
        400,
      );

    case "22P02":
      return ServerResult.failure(
        "Invalid data format",
        400,
      );

    case "22001":
      return ServerResult.failure(
        "One of the provided values is too long",
        400,
      );

    default:
      console.error("PostgreSQL error:", dbError);

      return ServerResult.failure(
        "A database error occurred",
        500,
      );
  }
}
