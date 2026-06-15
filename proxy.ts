// // // import { NextRequest, NextResponse } from "next/server";
// // // import { jwtVerify } from "jose";

// // // const JWT_SECRET = new TextEncoder().encode(
// // //   process.env.JWT_SECRET || "secret"
// // // );

// // // export async function middleware(request: NextRequest) {
// // //   const token =
// // //     request.cookies.get("token")?.value ||
// // //     request.headers.get("authorization")?.replace("Bearer ", "");

// // //   const pathname = request.nextUrl.pathname;

// // //   // Public Routes
// // //   const publicRoutes = [
// // //     "/login",
// // //     "/register",
// // //     "/",
// // //     "/products",
// // //   ];

// // //   if (publicRoutes.includes(pathname)) {
// // //     return NextResponse.next();
// // //   }

// // //   // Protected Routes
// // //   if (
// // //     pathname.startsWith("/dashboard") ||
// // //     pathname.startsWith("/profile") ||
// // //     pathname.startsWith("/cart") ||
// // //     pathname.startsWith("/wishlist") ||
// // //     pathname.startsWith("/checkout")
// // //   ) {
// // //     if (!token) {
// // //       return NextResponse.redirect(
// // //         new URL("/login", request.url)
// // //       );
// // //     }

// // //     try {
// // //       await jwtVerify(token, JWT_SECRET);

// // //       return NextResponse.next();
// // //     } catch {
// // //       return NextResponse.redirect(
// // //         new URL("/login", request.url)
// // //       );
// // //     }
// // //   }

// // //   // Admin Routes
// // //   if (pathname.startsWith("/admin")) {
// // //     if (!token) {
// // //       return NextResponse.redirect(
// // //         new URL("/login", request.url)
// // //       );
// // //     }

// // //     try {
// // //       const { payload } = await jwtVerify(
// // //         token,
// // //         JWT_SECRET
// // //       );

// // //       if (
// // //         payload.role !== "ADMIN" &&
// // //         payload.role !== "SUPER_ADMIN"
// // //       ) {
// // //         return NextResponse.redirect(
// // //           new URL("/", request.url)
// // //         );
// // //       }

// // //       return NextResponse.next();
// // //     } catch {
// // //       return NextResponse.redirect(
// // //         new URL("/login", request.url)
// // //       );
// // //     }
// // //   }

// // //   return NextResponse.next();
// // // }

// // // export const config = {
// // //   matcher: [
// // //     "/admin/:path*",
// // //     "/dashboard/:path*",
// // //     "/profile/:path*",
// // //     "/cart/:path*",
// // //     "/wishlist/:path*",
// // //     "/checkout/:path*",
// // //   ],
// // // };
// // // middleware.ts

// // import { NextRequest, NextResponse } from "next/server";

// // export function middleware(request: NextRequest) {
// //   const token = request.cookies.get("token")?.value;

// //   const protectedRoutes = [
// //     "/dashboard",
// //     "/profile",
// //     "/orders",
// //     "/wishlist",
// //     "/cart",
// //   ];

// //   const isProtectedRoute = protectedRoutes.some((route) =>
// //     request.nextUrl.pathname.startsWith(route)
// //   );

// //   if (isProtectedRoute && !token) {
// //     return NextResponse.redirect(
// //       new URL("/login", request.url)
// //     );
// //   }

// //   return NextResponse.next();
// // }

// // export const config = {
// //   matcher: [
// //     "/dashboard/:path*",
// //     "/profile/:path*",
// //     "/orders/:path*",
// //     "/wishlist/:path*",
// //     "/cart/:path*",
// //   ],
// // };
// import { NextRequest } from "next/server";
// import { NextResponse } from "next/server";
// import { getToken } from "next-auth/jwt";

// export async function middleware(
//   request: NextRequest
// ) {
//   const token = await getToken({
//     req: request,
//     secret: process.env.NEXTAUTH_SECRET,
//   });

//   const pathname = request.nextUrl.pathname;

//   // Protected Routes
//   const protectedRoutes = [
//     "/dashboard",
//     "/profile",
//     "/cart",
//     "/wishlist",
//     "/checkout",
//   ];

//   const isProtectedRoute =
//     protectedRoutes.some((route) =>
//       pathname.startsWith(route)
//     );

//   // Not logged in
//   if (
//     isProtectedRoute &&
//     !token
//   ) {
//     return NextResponse.redirect(
//       new URL(
//         "/login",
//         request.url
//       )
//     );
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: [
//     "/dashboard/:path*",
//     "/profile/:path*",
//     "/cart/:path*",
//     "/wishlist/:path*",
//     "/checkout/:path*",
//   ],
// };
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(
  request: NextRequest
) {
    console.log(
    "🔥 PROXY RUNNING:",
    request.nextUrl.pathname
  );

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });
    console.log("TOKEN:", token);

  const pathname =
    request.nextUrl.pathname;

  const protectedRoutes = [
    "/dashboard",
    "/profile",
    "/cart",
    "/wishlist",
    "/checkout",
  ];

  const isProtectedRoute =
    protectedRoutes.some((route) =>
      pathname.startsWith(route)
    );

  if (
    isProtectedRoute &&
    !token
  ) {
    return NextResponse.redirect(
      new URL(
        "/login",
        request.url
      )
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/profile/:path*",
    "/cart/:path*",
    "/wishlist/:path*",
    "/checkout/:path*",
  ],
};