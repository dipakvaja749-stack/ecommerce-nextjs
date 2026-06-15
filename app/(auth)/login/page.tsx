// import { AuthWrapper } from "@/components/auth/auth-wrapper";

// import { LoginForm } from "@/components/auth/login-form";

// export default function LoginPage() {
//   return (
//     <AuthWrapper
//       mode="login"
//       heading="Welcome back"
//       subheading="Sign in to continue your premium shopping experience."
//     >
//       <LoginForm />
//     </AuthWrapper>
//   );
// }
import { AuthWrapper } from "@/components/auth/auth-wrapper";
import { LoginForm }   from "@/components/auth/login-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:       "Sign In | Aurum",
  description: "Sign in to your Aurum account.",
};

export default function LoginPage() {
  return (
    <AuthWrapper
      mode="login"
      heading="Welcome back"
      subheading="Sign in to continue your premium shopping experience."
    >
      <LoginForm />
    </AuthWrapper>
  );
}