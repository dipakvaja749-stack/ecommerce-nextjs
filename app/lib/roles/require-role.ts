import {
  NextResponse,
} from "next/server";

import {
  getCurrentUser,
} from "@/app/lib/current-user";

export async function requireRole(
  roles: string[]
) {
  const user =
    await getCurrentUser();

  // Unauthorized
  if (!user) {
    return {
      error:
        NextResponse.json(
          {
            error:
              "Unauthorized",
          },
          { status: 401 }
        ),
    };
  }

  // Forbidden
  if (
    !roles.includes(
      user.role
    )
  ) {
    return {
      error:
        NextResponse.json(
          {
            error:
              "Forbidden",
          },
          { status: 403 }
        ),
    };
  }

  return { user };
}