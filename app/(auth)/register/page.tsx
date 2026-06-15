// import { AuthWrapper } from "@/components/auth/auth-wrapper";

// import { RegisterForm } from "@/components/auth/register-form";

// export default function RegisterPage() {
//   return (
//     <AuthWrapper
//       mode="register"
//       heading="Create account"
//       subheading="Join Aurum and explore luxury commerce."
//     >
//       <RegisterForm />
//     </AuthWrapper>
//   );
// }
import { AuthWrapper }  from "@/components/auth/auth-wrapper";
import { RegisterForm } from "@/components/auth/register-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:       "Create Account | Aurum",
  description: "Join Aurum and start your premium shopping journey.",
};

export default function RegisterPage() {
  return (
    <AuthWrapper
      mode="register"
      heading="Create your account"
      subheading="Join 50,000+ members and start your premium shopping journey."
    >
      <RegisterForm />
    </AuthWrapper>
  );
}