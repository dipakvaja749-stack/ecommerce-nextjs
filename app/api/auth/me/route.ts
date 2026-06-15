// import { getCurrentUser } from "@/app/lib/auth";

// import { NextResponse } from "next/server";

// export async function GET() {

 

//     try {
//            const user=await getCurrentUser();
//     if(!user){
//         return NextResponse.json({
//             error:"you are not authanicated"
//         },{status:401})
//     }
//     return NextResponse.json(user)
//     } catch (error) {
//         console.log("errror::::============>",error)
//          return NextResponse.json({
//             error:"internal sever error"
//         },{status:500})
//     }
// }
import { NextResponse } from "next/server";

import { cookies } from "next/headers";

import { prisma } from "@/app/lib/db";

import { verifyToken } from "@/app/lib/auth";

export async function GET() {
  try {
    const cookieStore =
      await cookies();

    const token =
      cookieStore.get("token")
        ?.value;

    if (!token) {
      return NextResponse.json(
        {
          error:
            "Unauthorized",
        },
        { status: 401 }
      );
    }

    const decoded =
      verifyToken(token);

    const user =
      await prisma.user.findUnique({
        where: {
          id: decoded.userId,
        },
      });

    if (!user) {
      return NextResponse.json(
        {
          error:
            "User not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,

      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Unauthorized",
      },
      { status: 401 }
    );
  }
}