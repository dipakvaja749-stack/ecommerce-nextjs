import {
  requireRole,
} from "./require-role";

export async function requireSupport() {
  return requireRole([
    "SUPER_ADMIN",
    "SUPPORT",
  ]);
}