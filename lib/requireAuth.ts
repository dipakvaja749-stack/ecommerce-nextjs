import { getCurrentUser } from "@/app/lib/current-user";
import { NextResponse } from "next/server";

export async function requireAuth(
  role: string,
  fn: () => Promise<Response>
) {
  try {

    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    if (user.role !== role) {
      return NextResponse.json(
        {
          success: false,
          message: "Forbidden",
        },
        { status: 403 }
      );
    }

    return await fn();

  } catch (error) {

    console.error("AUTH ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Authentication failed",
      },
      { status: 500 }
    );
  }
}