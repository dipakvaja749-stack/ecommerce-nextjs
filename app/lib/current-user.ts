// // import { cookies } from "next/headers";

// // import { prisma } from "@/app/lib/db";

// // import { verifyToken } from "@/app/lib/auth";

// // export const getCurrentUser =
// //   async () => {
// //     try {
// //       const cookieStore =
// //         await cookies();

// //       const token =
// //         cookieStore.get("token")
// //           ?.value;

// //       if (!token) return null;

// //       const decoded =
// //         verifyToken(token);

// //       const user =
// //         await prisma.user.findUnique({
// //           where: {
// //             id: decoded.userId,
// //           },
// //         });

// //       return user;
// //     } catch {
// //       return null;
// //     }
// //   };

// import jwt from "jsonwebtoken";

// import prisma
// from "@/app/lib/prisma";

// import {
//   headers,
// } from "next/headers";

// export async function
// getCurrentUser() {

//   try {

//     const headerList =
//       await headers();

//     const authHeader =
//       headerList.get(
//         "authorization"
//       );

//     if (!authHeader) {
//       return null;
//     }

//     const token =
//       authHeader.replace(
//         "Bearer ",
//         ""
//       );

//     const decoded =
//       jwt.verify(
//         token,
//         process.env.JWT_SECRET!
//       ) as {
//         userId: string;
//       };

//     const user =
//       await prisma.user.findUnique({

//         where: {
//           id:
//             decoded.userId,
//         },
//       });

//     return user;

//   } catch (error) {

//     console.error(error);

//     return null;
//   }
// }
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";

import  prisma from "@/lib/prisma";

export async function getCurrentUser() {
  try {
    const session =
      await getServerSession(authOptions);

    if (!session?.user?.id) {
      return null;
    }

    const user =
      await prisma.user.findUnique({
        where: {
          id: session.user.id,
        },
      });

    return user;
  } catch (error) {
    console.error(error);

    return null;
  }
}