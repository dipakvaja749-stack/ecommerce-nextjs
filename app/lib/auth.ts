// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
// import { PrismaClient, Role, User } from "@prisma/client";
// import { cookies } from "next/headers";

// import { prisma } from "@/app/lib/db";

// const SALT_ROUNDS = 10;
// const JWT_SECRET = process.env.JWT_SECRET!;
// export const hashPassword = async (password: string): Promise<string> => {
//   return bcrypt.hash(password, SALT_ROUNDS);
// };

// export const comparePassword = async (
//   password: string,
//   hashedPassword: string
// ): Promise<boolean> => {
//   return bcrypt.compare(password, hashedPassword);
// };
// // export const generateToken = (userid: string): string => {
// //   return jwt.sign(userid, JWT_SECRET, { expiresIn: "7d" });
// // };
// export const generateToken = (userid: string): string => {
//   return jwt.sign({ userid }, JWT_SECRET, { expiresIn: "7d" });
// };
// export const verifyToken = (token: string): {userid: string} => {
//   return jwt.verify(token, JWT_SECRET) as {userid: string};
// };
// export const getCurrentUser = async (): Promise<Omit<User, "password"> | null> => {
//   try {
//     const cookieStore = await cookies();
//     const token = cookieStore.get("token")?.value;

//     if (!token) return null;

//     const decode = verifyToken(token);

//     const userFromDb = await prisma.user.findUnique({
//       where: { id: decode.userid }, // ✅ was decode.userId — doesn't exist on TokenPayload
//     });

//     if (!userFromDb) return null;

//     const { password, ...user } = userFromDb;

//     return user; // ✅ no need for `as User` — TypeScript infers it correctly
//   } catch (error) {
//     console.error("getCurrentUser failed:", error); // ✅ don't silently swallow errors
//     return null;
//   }
// };

// export const checkUserpermission=(
//     user:User,
//     requiredRole:Role
// ):boolean => {
//     const rolehierarchy={
//         [Role.GUEST]:0,
//         [Role.USER]:1,
//         [Role.MANAGER]:2,
//          [Role.ADMIN]:3,

//     };
//     return rolehierarchy[user.role] >= rolehierarchy[requiredRole]

// }
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

const SALT_ROUNDS = 10;

export const hashPassword = async (
  password: string
): Promise<string> => {
  return bcrypt.hash(password, SALT_ROUNDS);
};

export const comparePassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

export const generateToken = (
  userId: string
): string => {
  return jwt.sign(
    { userId },
    JWT_SECRET,
    {
      expiresIn: JWT_EXPIRES_IN,
    }
  );
};

export const verifyToken = (
  token: string
): { userId: string } => {
  return jwt.verify(
    token,
    JWT_SECRET
  ) as { userId: string };
};