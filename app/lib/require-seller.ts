import { NextResponse } from "next/server";

import { getCurrentUser } from "./current-user";

export async function requireSeller() {
  const user =
    await getCurrentUser();

  if (!user) {
    return {
      error: NextResponse.json(
        {
          error: "Unauthorized",
        },
        { status: 401 }
      ),
    };
  }

  if (user.role !== "SELLER" ) {
    return {
      error: NextResponse.json(
        {
          error: "Seller access only",
        },
        { status: 403 }
      ),
    };
  }

  return { user };
}