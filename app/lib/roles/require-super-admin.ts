import {
  requireRole,
} from "./require-role";

export async function requireSuperAdmin() {
  return requireRole([
    "SUPER_ADMIN",
  ]);
}