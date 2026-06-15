// import NextAuth from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import api from "@/app/lib/axios";

// export const authOptions = {

//   providers: [

//     CredentialsProvider({

//       name: "credentials",

//       credentials: {

//         email: {
//           label: "Email",
//           type: "email",
//         },

//         password: {
//           label: "Password",
//           type: "password",
//         },
//       },

//       async authorize(credentials) {

//         try {

//           if (
//             !credentials?.email ||
//             !credentials?.password
//           ) {
//             return null;
//           }

//           const res =
//             await api.post(
//               "/api/auth/login",
//               {
//                 email:
//                   credentials.email,

//                 password:
//                   credentials.password,
//               }
//             );

//           const data =
//             res.data;

//           if (!data.success) {
//             return null;
//           }

//           return {

//             id:
//               data.user.id,

//             name:
//               data.user.name,

//             email:
//               data.user.email,

//             role:
//               data.user.role,

//             token:
//               data.token,
//           };

//         } catch (error) {

//           console.error(error);

//           return null;
//         }
//       },
//     }),
//   ],

//   session: {
//     strategy: "jwt" as const,
//   },

//   callbacks: {

//     async jwt({
//       token,
//       user,
//     }: any) {

//       if (user) {

//         token.id =
//           user.id;

//         token.role =
//           user.role;

//         token.accessToken =
//           user.token;
//       }

//       return token;
//     },

//     async session({
//       session,
//       token,
//     }: any) {

//       if (session.user) {

//         session.user.id =
//           token.id;

//         session.user.role =
//           token.role;

//         session.user.accessToken =
//           token.accessToken;
//       }

//       return session;
//     },
//   },

//   pages: {
//     signIn: "/login",
//   },

//   secret:
//     process.env.NEXTAUTH_SECRET,
// };

import NextAuth, {
  type NextAuthOptions,
} from "next-auth";

import CredentialsProvider from "next-auth/providers/credentials";

import api from "@/app/lib/axios";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",

      credentials: {
        email: {
          label: "Email",
          type: "email",
        },

        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        if (
          !credentials?.email ||
          !credentials?.password
        ) {
          return null;
        }

        try {
          const res = await api.post(
            "/api/auth/login",
            {
              email: credentials.email,
              password:
                credentials.password,
            }
          );

          const data = res.data;

          if (!data.success) {
            return null;
          }

          return {
            id: data.user.id,
            name: data.user.name,
            email: data.user.email,
            role: data.user.role,
            accessToken: data.token,
          };
        } catch (error) {
          console.log(error);

          return null;
        }
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({
      token,
      user,
    }) {
      if (user) {
        token.id = user.id;

        token.role =
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (user as any).role;

        token.accessToken =
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (user as any).accessToken;
      }

      return token;
    },

    async session({
      session,
      token,
    }) {
      if (session.user) {
        session.user.id =
          token.id as string;

        session.user.role =
          token.role as string;

        session.user.accessToken =
          token.accessToken as string;
      }

      return session;
    },
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);