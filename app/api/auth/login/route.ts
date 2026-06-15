// // import { NextRequest, NextResponse } from "next/server";
// // import { hashPassword, generateToken, comparePassword } from "@/app/lib/auth";
// // import { prisma } from "@/app/lib/db";

// // export async function POST(request: NextRequest) {
// //   try {
// //     const {email, password, teamcode } = await request.json();

// //     // ─── Validate Fields ───────────────────────────────────────────
// //     if ( !email || !password) {
// //       return NextResponse.json(
// //         { error: " email and password are required" },
// //         { status: 400 }
// //       );
// //     }

// //     if (password.length < 6) {
// //       return NextResponse.json(
// //         { error: "Password must be at least 6 characters" },
// //         { status: 400 }
// //       );
// //     }

// //     // ─── Check Existing User ───────────────────────────────────────
// //     const userFromDb = await prisma.user.findUnique({
// //       where: { email },
// //       include:{team:true}
// //     });

// //     if (userFromDb) {
// //       return NextResponse.json(
// //         { error: "invalid creaditioanl" },
// //         { status: 401 }
// //       );
// //     }
// //         const isvalidpassowrd= await comparePassword(password,userFromDb.password)
// //          if (!isvalidpassowrd) {
// //       return NextResponse.json(
// //         { error: "invalid passowrd" },
// //         { status: 401 }
// //       );
// //     }
// //     // ─── Check Team Code ──────────────────────────────────────────

// //     // ─── Generate Token ────────────────────────────────────────────
// //     const token = generateToken(userFromDb.id);

// //     // ─── Build Response ────────────────────────────────────────────
// //     const response = NextResponse.json(
// //       {
// //         message: "login successful",
// //         user: {
// //           id: userFromDb.id,
// //           name: userFromDb.name,
// //           email: userFromDb.email,
// //           role: userFromDb.role,
// //           teamId: userFromDb.teamId,
// //           team: userFromDb.team,
// //           token,
// //         },
// //       },
// //       { status: 201 }
// //     );

// //     // ─── Set Cookie ────────────────────────────────────────────────
// //     response.cookies.set("token", token, {
// //       httpOnly: true,
// //       secure: process.env.NODE_ENV === "production",
// //       sameSite: "lax",
// //       maxAge: 60 * 60 * 24 * 7, // 7 days
// //     });

// //     return response;

// //   } catch (error) {
// //     console.error("login failed:", error);
// //     return NextResponse.json(
// //       { error: "Internal server error, something went wrong!" },
// //       { status: 500 }
// //     );
// //   }
// // }
// import { NextRequest, NextResponse } from "next/server";
// import { generateToken, comparePassword } from "@/app/lib/auth";
// import { prisma } from "@/app/lib/db";

// export async function POST(request: NextRequest) {
//   try {
//     const { email, password } = await request.json();

//     // ─── Validate Fields ───────────────────────────────────────────
//     if (!email || !password) {
//       return NextResponse.json(
//         { error: "Email and password are required" },
//         { status: 400 }
//       );
//     }

//     if (password.length < 6) {
//       return NextResponse.json(
//         { error: "Password must be at least 6 characters" },
//         { status: 400 }
//       );
//     }

//     // ─── Find User ─────────────────────────────────────────────────
//     const userFromDb = await prisma.user.findUnique({
//       where: { email },
//       include: { team: true },
//     });

//     if (!userFromDb) { // ✅ was: if(userFromDb) — logic was inverted
//       return NextResponse.json(
//         { error: "Invalid credentials" },
//         { status: 401 }
//       );
//     }

//     // ─── Check Password ────────────────────────────────────────────
//     const isValidPassword = await comparePassword(password, userFromDb.password); // ✅ now userFromDb is guaranteed not null
//     if (!isValidPassword) {
//       return NextResponse.json(
//         { error: "Invalid credentials" }, // same message — don't reveal which field is wrong
//         { status: 401 }
//       );
//     }

//     // ─── Generate Token ────────────────────────────────────────────
//     const token = generateToken(userFromDb.id);

//     // ─── Build Response ────────────────────────────────────────────
//     const response = NextResponse.json(
//       {
//         message: "Login successful",
//         user: {
//           id: userFromDb.id,
//           name: userFromDb.name,
//           email: userFromDb.email,
//           role: userFromDb.role,
//           teamId: userFromDb.teamId,
//           team: userFromDb.team,
        
//         },
//           token
//       },
//       { status: 200 } // ✅ was 201 — login should return 200, not 201 (201 = created)
//     );

//     // ─── Set Cookie ────────────────────────────────────────────────
//     response.cookies.set("token", token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "lax",
//       maxAge: 60 * 60 * 24 * 7,
//     });

//     return response;

//   } catch (error) {
//     console.error("Login failed:", error);
//     return NextResponse.json(
//       { error: "Internal server error, something went wrong!" },
//       { status: 500 }
//     );
//   }
// }
import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/app/lib/db";

import {
  comparePassword,
  generateToken,
} from "@/app/lib/auth";

export async function POST(
  request: NextRequest
) {
  try {
    const body = await request.json();

    const {
      email,
      password,
    } = body;

    // Validation
    if (
      !email ||
      !password
    ) {
      return NextResponse.json(
        {
          error:
            "Email and password required",
        },
        { status: 400 }
      );
    }

    // Find User
    const user =
      await prisma.user.findUnique({
        where: { email },
      });

    if (!user) {
      return NextResponse.json(
        {
          error:
            "Invalid credentials",
        },
        { status: 401 }
      );
    }

    // Compare Password
    const isPasswordValid =
      await comparePassword(
        password,
        user.password
      );

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          error:
            "Invalid credentials",
        },
        { status: 401 }
      );
    }

    // Generate Token
    const token = generateToken(
      user.id
    );

    // Response
    const response =
      NextResponse.json({
        success: true,
        message:
          "Login successful",

        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },

        token,
      });

    // Set Cookie
    response.cookies.set(
      "token",
      token,
      {
        httpOnly: true,
        secure:
          process.env.NODE_ENV ===
          "production",

        sameSite: "lax",

        maxAge:
          60 * 60 * 24 * 7,
      }
    );

    return response;
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Internal Server Error",
      },
      { status: 500 }
    );
  }
}