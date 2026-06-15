// // import { NextRequest, NextResponse } from "next/server"
// // import { generateToken, hashPassword } from "@/app/lib/auth";

// // import { prisma } from "@/app/lib/db"; // ✅ import from db.ts — not new PrismaClient()


// // export async function POST(request: NextRequest) { // ❌ was: export async const POST
// //   try {
// //     const { name, email, password, teamcode } = await request.json();

// //     if (!name || !email || !password) {
// //       return NextResponse.json(
// //         { error: "name, email, password are required" },
// //         { status: 400 }
// //       );
// //     }

// //     // Check existing user
// //     const existingUser = await prisma.user.findUnique({
// //       where: { email },
// //     });

// //     if (existingUser) { // ❌ was: if(!existingUser) — logic was inverted
// //       return NextResponse.json(
// //         { error: "User with this email already exists" },
// //         { status: 409 }
// //       );
// //     }

// //     let teamId: string | undefined; // ❌ was: let teamid = string | undefined (= not :)

// //     if (teamcode) {
// //       const team = await prisma.team.findUnique({
// //         where: { code: teamcode },
// //       });

// //       if (!team) { // ❌ was: if(team) — logic was inverted
// //         return NextResponse.json(
// //           { error: "Please enter a valid team code" },
// //           { status: 400 }
// //         );
// //       }

// //       teamId = team.id; // ❌ was outside if block, causing 'team is possibly null'
// //     }

// //     const hashedPassword = await hashPassword(password);

// //     const user = await prisma.user.create({
// //       data: {
// //         name,
// //         email,
// //         password: hashedPassword,
// //         ...(teamId && { teamId }), // only include teamId if it exists
// //       },
// //       include:{
// //         team:true
// //       }
// //     });

// //     const { password: _, ...safeUser } = user; // strip password from response

// //     return NextResponse.json({ user: safeUser }, { status: 201 });

// //     const token=generateToken(user.id)

// //     const response=NextResponse.json({
// //         user:{
// //             id:user.id,
// //             email:user.email,
// //             name:user.name,
// //             role:user.role,
// //             teamId:user.teamId,
// //             team:user.team,
// //             token,
// //         }
// //     })

// //     // set cookie
// //      response.cookies.set("token", token, {
// //       httpOnly: true,                                       // JS can't access cookie — prevents XSS
// //       secure: process.env.NODE_ENV === "production",        // HTTPS only in production
// //       sameSite: "lax",                                      // protects against CSRF
// //       maxAge: 60 * 60 * 24 * 7,                            // 7 days in seconds
// //     });

// //     return response;
// //   } catch (error) {
   
// //       console.error("Registration failed:", error);
// //     return NextResponse.json(
// //       { error: "Internal server error, Something went wrong!" },
// //       { status: 500 }
// //     );
// //   }
// // }
// import { NextRequest, NextResponse } from "next/server";
// import { hashPassword, generateToken } from "@/app/lib/auth";
// import { prisma } from "@/app/lib/db";

// export async function POST(request: NextRequest) {
//   try {
//     const { name, email, password, teamcode } = await request.json();

//     // ─── Validate Fields ───────────────────────────────────────────
//     if (!name || !email || !password) {
//       return NextResponse.json(
//         { error: "Name, email and password are required" },
//         { status: 400 }
//       );
//     }

//     if (password.length < 6) {
//       return NextResponse.json(
//         { error: "Password must be at least 6 characters" },
//         { status: 400 }
//       );
//     }

//     // ─── Check Existing User ───────────────────────────────────────
//     const existingUser = await prisma.user.findUnique({
//       where: { email },
//     });

//     if (existingUser) {
//       return NextResponse.json(
//         { error: "User with this email already exists" },
//         { status: 409 }
//       );
//     }

//     // ─── Check Team Code ───────────────────────────────────────────
//     let teamId: string | undefined;

//     if (teamcode) {
//       const team = await prisma.team.findUnique({
//         where: { code: teamcode },
//       });

//       if (!team) {
//         return NextResponse.json(
//           { error: "Please enter a valid team code" },
//           { status: 400 }
//         );
//       }

//       teamId = team.id;
//     }

//     // ─── Hash Password ─────────────────────────────────────────────
//     const hashedPassword = await hashPassword(password);

//     // ─── Create User ───────────────────────────────────────────────
//     const user = await prisma.user.create({
//       data: {
//         name,
//         email,
//         password: hashedPassword,
//         ...(teamId && { teamId }),
//       },
//       include: { team: true },
//     });

//     // ─── Generate Token ────────────────────────────────────────────
//     const token = generateToken(user.id);

//     // ─── Build Response ────────────────────────────────────────────
//     const response = NextResponse.json(
//       {
//         message: "Registration successful",
//         user: {
//           id: user.id,
//           name: user.name,
//           email: user.email,
//           role: user.role,
//           teamId: user.teamId,
//           team: user.team,
      
//         },
//           token
//       },
//       { status: 201 }
//     );

//     // ─── Set Cookie ────────────────────────────────────────────────
//     response.cookies.set("token", token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "lax",
//       maxAge: 60 * 60 * 24 * 7, // 7 days
//     });

//     return response;

//   } catch (error) {
//     console.error("Registration failed:", error);
//     return NextResponse.json(
//       { error: "Internal server error, something went wrong!" },
//       { status: 500 }
//     );
//   }
// }
import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/app/lib/db";
import {
  hashPassword,
  generateToken,
} from "@/app/lib/auth"

export async function POST(
  request: NextRequest
) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      password,
    } = body;

    // Validation
    if (
      !name ||
      !email ||
      !password
    ) {
      return NextResponse.json(
        {
          error:
            "All fields are required",
        },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        {
          error:
            "Password must be at least 6 characters",
        },
        { status: 400 }
      );
    }

    // Check Existing User
    const existingUser =
      await prisma.user.findUnique({
        where: { email },
      });

    if (existingUser) {
      return NextResponse.json(
        {
          error:
            "User already exists",
        },
        { status: 409 }
      );
    }

    // Hash Password
    const hashedPassword =
      await hashPassword(password);

    // Create User
    const user =
      await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
        },
      });

    // Generate Token
    const token = generateToken(
      user.id
    );

    // Response
    const response =
      NextResponse.json(
        {
          success: true,
          message:
            "Registration successful",

          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },

          token,
        },
        { status: 201 }
      );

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