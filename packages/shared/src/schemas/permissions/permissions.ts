import { z } from "zod";

export const permissions = {
  students: ["create", "read", "update", "delete"],
  teachers: ["create", "read", "update", "delete"],
  courses: ["create", "read", "update", "delete"],
  reservations: ["create", "read", "update", "delete"],
  reports: ["read", "export"],
  settings: ["read", "update"],
} as const;

// TypeScript types

export type Resource = keyof typeof permissions;

export type Action<R extends Resource> = (typeof permissions)[R][number];

export type Permission = {
  [R in Resource]: {
    resource: R;
    actions: readonly Action<R>[];
  };
}[Resource];

// Runtime validation

export function isValidPermission(
  resource: string,
  actions: string[],
): boolean {
  if (!Object.prototype.hasOwnProperty.call(permissions, resource)) {
    return false;
  }

  const allowedActions = permissions[resource as Resource] as readonly string[];

  return actions.every((action) => allowedActions.includes(action));
}
export function isSuperAdmin(userPermissions: readonly Permission[]): boolean {
  return Object.entries(permissions).every(([resource, allowedActions]) => {
    const userPermission = userPermissions.find(
      (permission) => permission.resource === resource,
    );

    return (
      userPermission !== undefined &&
      allowedActions.every((action) =>
        userPermission.actions.includes(action as never),
      )
    );
  });
}
// Zod schema

export const permissionSchema = z
  .object({
    resource: z.string(),
    actions: z.array(z.string()),
  })
  .refine((value) => isValidPermission(value.resource, value.actions), {
    message: "Invalid resource or actions",
  });

// Default permissions

export const defaultPermissions = [
  { resource: "students", actions: ["read"] },
  { resource: "teachers", actions: ["read"] },
  { resource: "courses", actions: ["read"] },
  { resource: "settings", actions: ["read"] },
] as const satisfies readonly Permission[];

export const defaultPermissionsSchema = z.array(permissionSchema);
