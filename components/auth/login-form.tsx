// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Eye, EyeOff, AlertCircle, Loader2, ArrowRight } from "lucide-react";

// import { loginSchema, type LoginFormValues } from "@/schemas/auth";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/Input";
// import { Checkbox } from "@/components/ui/Checkbox";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/Form";
// import { SocialLogin } from "@/components/auth/social-login";
// import { cn } from "@/lib/utils";
// import api from "@/app/lib/axios";
// import { signIn } from "next-auth/react";

// export function LoginForm() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [serverError, setServerError] = useState<string | null>(null);
//   const [isSuccess, setIsSuccess] = useState(false);

//   const form = useForm<LoginFormValues>({
//     resolver: zodResolver(loginSchema),
//     defaultValues: {
//       email: "",
//       password: "",
//       rememberMe: false,
//     },
//     mode: "onTouched",
//   });

//   const {
//     formState: { isSubmitting },
//   } = form;

//   const isLoading = isSubmitting;

// //   async function onSubmit(values: LoginFormValues) {
// //     setServerError(null);
// //     try {
// //       // Replace with actual auth logic
// //       await new Promise((resolve, reject) =>
// //         setTimeout(() => {
// //           // Simulate occasional server error for demo
// //           if (values.email === "error@test.com") {
// //             reject(new Error("Invalid email or password. Please try again."));
// //           } else {
// //             resolve(values);
// //           }
// //         }, 1800)
// //       );
// //       setIsSuccess(true);
// //     } catch (err) {
// //       setServerError(
// //         err instanceof Error
// //           ? err.message
// //           : "Something went wrong. Please try again."
// //       );
// //     }
// //   }
// async function onSubmit(
//   values: LoginFormValues
// ) {
//   try {
//     setServerError(null);

//     const result = await signIn(
//       "credentials",
//       {
//         email: values.email,
//         password: values.password,
//         redirect: false,
//       }
//     );

//     if (result?.error) {
//       setServerError(
//         "Invalid email or password."
//       );
//       return;
//     }

//     setIsSuccess(true);

//     // 👇 Get Session
//     const response = await fetch(
//       "/api/auth/session"
//     );

//     const session =
//       await response.json();

//     const role =
//       session?.user?.role;

//     setTimeout(() => {
//       // 👇 CUSTOMER → HOME
//       if (role === "CUSTOMER") {
//         window.location.href = "/";
//       }

//       // 👇 ADMIN → DASHBOARD
//       else {
//         window.location.href =
//           "/dashboard";
//       }
//     }, 1000);
//   } catch {
//     setServerError(
//       "Something went wrong. Please try again."
//     );
//   }
// }
//   return (
//     <div className="space-y-5">
//       {/* Social logins */}
//       <SocialLogin isLoading={isLoading} />

//       {/* Server error */}
//       {serverError && (
//         <div
//           role="alert"
//           className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm animate-fade-in"
//         >
//           <AlertCircle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
//           <p className="text-destructive font-medium">{serverError}</p>
//         </div>
//       )}

//       {/* Success state */}
//       {isSuccess && (
//         <div
//           role="status"
//           className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 dark:border-green-800/30 dark:bg-green-900/10 px-4 py-3 text-sm animate-fade-in"
//         >
//           <div className="h-4 w-4 rounded-full bg-green-500 flex items-center justify-center shrink-0">
//             <svg
//               className="h-2.5 w-2.5 text-white"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               strokeWidth={3}
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M5 13l4 4L19 7"
//               />
//             </svg>
//           </div>
//           <p className="text-green-700 dark:text-green-400 font-medium">
//             Signed in successfully. Redirecting…
//           </p>
//         </div>
//       )}

//       <Form {...form}>
//         <form
//           onSubmit={form.handleSubmit(onSubmit)}
//           className="space-y-4"
//           noValidate
//         >
//           {/* Email */}
//           <FormField
//             control={form.control}
//             name="email"
//             render={({ field, fieldState }) => (
//               <FormItem>
//                 <FormLabel>Email address</FormLabel>
//                 <FormControl>
//                   <Input
//                     {...field}
//                     type="email"
//                     placeholder="you@example.com"
//                     autoComplete="email"
//                     inputMode="email"
//                     hasError={!!fieldState.error}
//                     disabled={isLoading || isSuccess}
//                     className="mt-1"
//                   />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           {/* Password */}
//           <FormField
//             control={form.control}
//             name="password"
//             render={({ field, fieldState }) => (
//               <FormItem>
//                 <div className="flex items-center justify-between">
//                   <FormLabel>Password</FormLabel>
//                   <Link
//                     href="/forgot-password"
//                     className="text-xs font-medium text-brand-600 hover:text-brand-500 transition-colors duration-150"
//                     tabIndex={0}
//                   >
//                     Forgot password?
//                   </Link>
//                 </div>
//                 <FormControl>
//                   <div className="relative mt-1">
//                     <Input
//                       {...field}
//                       type={showPassword ? "text" : "password"}
//                       placeholder="••••••••"
//                       autoComplete="current-password"
//                       hasError={!!fieldState.error}
//                       disabled={isLoading || isSuccess}
//                       className="pr-11"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword((v) => !v)}
//                       className={cn(
//                         "absolute right-3 top-1/2 -translate-y-1/2",
//                         "text-muted-foreground hover:text-foreground transition-colors duration-150",
//                         "focus-visible:outline-none focus-visible:text-foreground",
//                         "rounded-md p-0.5"
//                       )}
//                       aria-label={
//                         showPassword ? "Hide password" : "Show password"
//                       }
//                       tabIndex={0}
//                     >
//                       {showPassword ? (
//                         <EyeOff className="h-4 w-4" />
//                       ) : (
//                         <Eye className="h-4 w-4" />
//                       )}
//                     </button>
//                   </div>
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           {/* Remember me */}
//           <FormField
//             control={form.control}
//             name="rememberMe"
//             render={({ field }) => (
//               <FormItem>
//                 <div className="flex items-center gap-2.5">
//                   <FormControl>
//                     <Checkbox
//                       id="rememberMe"
//                       checked={field.value}
//                       onCheckedChange={field.onChange}
//                       disabled={isLoading || isSuccess}
//                       aria-label="Remember me for 30 days"
//                     />
//                   </FormControl>
//                   <label
//                     htmlFor="rememberMe"
//                     className="text-sm text-muted-foreground cursor-pointer select-none hover:text-foreground transition-colors duration-150"
//                   >
//                     Remember me for 30 days
//                   </label>
//                 </div>
//               </FormItem>
//             )}
//           />

//           {/* Submit */}
//           <Button
//             type="submit"
//             size="lg"
//             className="w-full mt-2 group"
//             disabled={isLoading || isSuccess}
//           >
//             {isLoading ? (
//               <>
//                 <Loader2 className="h-4 w-4 animate-spin" />
//                 <span>Signing in…</span>
//               </>
//             ) : isSuccess ? (
//               <>
//                 <span>Redirecting</span>
//                 <div className="h-4 w-4 rounded-full bg-white/25 flex items-center justify-center">
//                   <svg
//                     className="h-2.5 w-2.5 text-white"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                     strokeWidth={3}
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M5 13l4 4L19 7"
//                     />
//                   </svg>
//                 </div>
//               </>
//             ) : (
//               <>
//                 <span>Sign in to Aurum</span>
//                 <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
//               </>
//             )}
//           </Button>
//         </form>
//       </Form>
//     </div>
//   );
// }
"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, AlertCircle, Loader2, ArrowRight, LogIn } from "lucide-react";
import { signIn } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { SocialLogin } from "@/components/auth/social-login";

// ─── Schema ───────────────────────────────────────────────────────────────────

const loginSchema = z.object({
  email:      z.string().min(1, "Email is required").email("Enter a valid email"),
  password:   z.string().min(1, "Password is required").min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean().default(false),
});

type LoginFormValues = z.infer<typeof loginSchema>;

// ─── Shared Input Styles ──────────────────────────────────────────────────────

const inputBase =
  "w-full bg-zinc-800/70 border rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

const inputNormal = `${inputBase} border-zinc-700 hover:border-zinc-600 focus:border-amber-500/60 focus:ring-amber-500/10`;
const inputError  = `${inputBase} border-red-500/60 focus:border-red-500/60 focus:ring-red-500/10`;

// ─── Component ────────────────────────────────────────────────────────────────

export function LoginForm() {
  const [showPw,       setShowPw]       = useState(false);
  const [serverError,  setServerError]  = useState<string | null>(null);
  const [isSuccess,    setIsSuccess]    = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", rememberMe: false },
    mode: "onTouched",
  });

  async function onSubmit(values: LoginFormValues) {
    setServerError(null);
    try {
      const result = await signIn("credentials", {
        email:    values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        setServerError("Invalid email or password. Please try again.");
        return;
      }

      setIsSuccess(true);

      // Fetch session to determine role-based redirect
      const res     = await fetch("/api/auth/session");
      const session = await res.json();
      const role    = session?.user?.role;

      setTimeout(() => {
        window.location.href = role === "CUSTOMER" ? "/" : "/dashboard";
      }, 1000);

    } catch {
      setServerError("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="space-y-5">
      {/* Social buttons */}
      <SocialLogin isLoading={isSubmitting || isSuccess} />

      {/* Server error */}
      <AnimatePresence>
        {serverError && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1,  y: 0  }}
            exit={{   opacity: 0, y: -8  }}
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm"
          >
            <AlertCircle className="h-4 w-4 text-red-400 mt-0.5 shrink-0" />
            <p className="text-red-400 font-medium">{serverError}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success state */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1,  y: 0  }}
            role="status"
            className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm"
          >
            <div className="h-5 w-5 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
              <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-emerald-400 font-semibold">Signed in! Redirecting…</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest">
            Email address
          </label>
          <input
            {...register("email")}
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            inputMode="email"
            disabled={isSubmitting || isSuccess}
            className={errors.email ? inputError : inputNormal}
          />
          {errors.email && (
            <p className="text-xs text-red-400 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              {...register("password")}
              type={showPw ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="current-password"
              disabled={isSubmitting || isSuccess}
              className={`${errors.password ? inputError : inputNormal} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors p-0.5 rounded-md"
              aria-label={showPw ? "Hide password" : "Show password"}
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-red-400 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Remember me */}
        <div className="flex items-center gap-2.5">
          <input
            {...register("rememberMe")}
            type="checkbox"
            id="rememberMe"
            disabled={isSubmitting || isSuccess}
            className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 accent-amber-500 cursor-pointer disabled:opacity-50"
          />
          <label
            htmlFor="rememberMe"
            className="text-sm text-zinc-500 cursor-pointer select-none hover:text-zinc-300 transition-colors"
          >
            Remember me for 30 days
          </label>
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          whileTap={{ scale: 0.98 }}
          disabled={isSubmitting || isSuccess}
          className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-zinc-900 font-black rounded-xl text-sm transition-all shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 group"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing in…
            </>
          ) : isSuccess ? (
            <>
              Redirecting
              <div className="h-4 w-4 rounded-full bg-zinc-900/25 flex items-center justify-center">
                <svg className="h-2.5 w-2.5 text-zinc-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </>
          ) : (
            <>
              <LogIn className="h-4 w-4" />
              Sign in to Aurum
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </motion.button>
      </form>
    </div>
  );
}