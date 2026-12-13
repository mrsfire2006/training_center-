import "better-auth";

declare module "better-auth" {
  interface User {
    permissions: {
      resource: string;
      action: string;
    }[];
  }
}
