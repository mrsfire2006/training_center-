import {
  ServerResult,
  type Resource,
  type Action,
  type Result,
} from "@training-center/shared";
import { auth } from "../auth/auth.js";

type AuthData = NonNullable<Awaited<ReturnType<typeof auth.api.getSession>>>;

type UserWithPermissions = AuthData["user"];

export function withPermission<
  R extends Resource,
  A extends Action<R>,
  Args extends unknown[],
  T,
>(handler: (...args: Args) => Promise<Result<T>>, resource: R, action: A) {
  return async (
    user: UserWithPermissions,
    ...args: Args
  ): Promise<Result<T>> => {
    if (process.env.NODE_ENV === "development") {
      return handler(...args);
    }
    const hasPermission = user.permissions.some(
      (permission) =>
        permission.resource === resource && permission.action === action,
    );

    if (!hasPermission) {
      return ServerResult.failure(
        "You don't have permission to perform this action",
        403,
      );
    }

    return handler(...args);
  };
}
