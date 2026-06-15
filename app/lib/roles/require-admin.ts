import {
  requireRole,
} from "./require-role";

export async function requireAdmin() {
  return requireRole([
    "SUPER_ADMIN",
    "ADMIN",
  ]);
}