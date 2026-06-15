import {
  requireRole,
} from "./require-role";

export async function requireInventoryManager() {
  return requireRole([
    "SUPER_ADMIN",
    "INVENTORY_MANAGER",
  ]);
}