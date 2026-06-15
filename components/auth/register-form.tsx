// "use client";

// import { useState, useMemo } from "react";
// import Link from "next/link";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import {
//   Eye,
//   EyeOff,
//   AlertCircle,
//   Loader2,
//   ArrowRight,
//   Check,
//   X,
// } from "lucide-react";

// import { registerSchema, type RegisterFormValues } from "@/schemas/auth";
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
// import axios from "axios";

// // Password strength rules
// const passwordRules = [
//   { id: "length", label: "At least 8 characters", test: (p: string) => p.length >= 8 },
//   { id: "upper", label: "One uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
//   { id: "number", label: "One number", test: (p: string) => /[0-9]/.test(p) },
// ];

// function PasswordStrengthIndicator({ password }: { password: string }) {
//   const rules = useMemo(
//     () => passwordRules.map((r) => ({ ...r, passed: r.test(password) })),
//     [password]
//   );

//   const passedCount = rules.filter((r) => r.passed).length;
//   const strength =
//     passedCount === 0
//       ? null
//       : passedCount === 1
//         ? "weak"
//         : passedCount === 2
//           ? "fair"
//           : "strong";

//   if (!password) return null;

//   return (
//     <div className="space-y-2 animate-fade-in">
//       <div className="flex gap-1.5">
//         {[1, 2, 3].map((i) => (
//           <div
//             key={i}
//             className={cn(
//               "h-1 flex-1 rounded-full transition-all duration-400",
//               passedCount >= i
//                 ? passedCount === 1
//                   ? "bg-red-400"
//                   : passedCount === 2
//                     ? "bg-amber-400"
//                     : "bg-green-500"
//                 : "bg-border"
//             )}
//           />
//         ))}
//       </div>
//       <div className="flex items-center justify-between">
//         <p
//           className={cn(
//             "text-xs font-medium transition-colors",
//             strength === "weak" && "text-red-500",
//             strength === "fair" && "text-amber-500",
//             strength === "strong" && "text-green-600"
//           )}
//         >
//           {strength === "weak" && "Weak password"}
//           {strength === "fair" && "Getting stronger"}
//           {strength === "strong" && "Strong password"}
//         </p>
//       </div>
//       <ul className="grid grid-cols-1 gap-1">
//         {rules.map((rule) => (
//           <li key={rule.id} className="flex items-center gap-1.5">
//             <div
//               className={cn(
//                 "h-3.5 w-3.5 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200",
//                 rule.passed
//                   ? "bg-green-500"
//                   : "bg-border"
//               )}
//             >
//               {rule.passed ? (
//                 <Check className="h-2 w-2 text-white" strokeWidth={3} />
//               ) : (
//                 <X className="h-2 w-2 text-muted-foreground/40" strokeWidth={3} />
//               )}
//             </div>
//             <span
//               className={cn(
//                 "text-xs transition-colors",
//                 rule.passed ? "text-green-700 dark:text-green-400" : "text-muted-foreground"
//               )}
//             >
//               {rule.label}
//             </span>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export function RegisterForm() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [serverError, setServerError] = useState<string | null>(null);
//   const [isSuccess, setIsSuccess] = useState(false);

//   const form = useForm<RegisterFormValues>({
//     resolver: zodResolver(registerSchema),
//     defaultValues: {
//       fullName: "",
//       email: "",
//       password: "",
//       confirmPassword: "",
//       acceptTerms: false,
//     },
//     mode: "onTouched",
//   });

//   const {
//     formState: { isSubmitting },
//     watch,
//   } = form;

//   const passwordValue = watch("password");
//   const isLoading = isSubmitting;

//   async function onSubmit(values: RegisterFormValues) {
//   setServerError(null);
//   try {
//     const { data } = await axios.post("/api/auth/register", {
//       name: values.fullName,
//       email: values.email,
//       password: values.password,
//     });

//     if (!data.success) {
//       setServerError(data.error || "Something went wrong.");
//       return;
//     }

//     setIsSuccess(true);

//     await signIn("credentials", {
//       email: values.email,
//       password: values.password,
//       redirect: false,
//     });

//     setTimeout(() => {
//       window.location.href = "/dashboard";
//     }, 1000);

//   } catch (error: unknown) {
//     if (axios.isAxiosError(error)) {
//       setServerError(error.response?.data?.error || "Something went wrong.");
//     } else {
//       setServerError("Something went wrong. Please try again.");
//     }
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
//             <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
//           </div>
//           <p className="text-green-700 dark:text-green-400 font-medium">
//             Account created! Check your email to verify.
//           </p>
//         </div>
//       )}

//       <Form {...form}>
//         <form
//           onSubmit={form.handleSubmit(onSubmit)}
//           className="space-y-4"
//           noValidate
//         >
//           {/* Full name */}
//           <FormField
//             control={form.control}
//             name="fullName"
//             render={({ field, fieldState }) => (
//               <FormItem>
//                 <FormLabel>Full name</FormLabel>
//                 <FormControl>
//                   <Input
//                     {...field}
//                     type="text"
//                     placeholder="Jane Aurum"
//                     autoComplete="name"
//                     hasError={!!fieldState.error}
//                     disabled={isLoading || isSuccess}
//                     className="mt-1"
//                   />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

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
//                 <FormLabel>Password</FormLabel>
//                 <FormControl>
//                   <div className="relative mt-1">
//                     <Input
//                       {...field}
//                       type={showPassword ? "text" : "password"}
//                       placeholder="Create a strong password"
//                       autoComplete="new-password"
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
//                         "focus-visible:outline-none focus-visible:text-foreground rounded-md p-0.5"
//                       )}
//                       aria-label={showPassword ? "Hide password" : "Show password"}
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
//                 {/* Password strength */}
//                 {passwordValue && (
//                   <div className="mt-2">
//                     <PasswordStrengthIndicator password={passwordValue} />
//                   </div>
//                 )}
//               </FormItem>
//             )}
//           />

//           {/* Confirm password */}
//           <FormField
//             control={form.control}
//             name="confirmPassword"
//             render={({ field, fieldState }) => (
//               <FormItem>
//                 <FormLabel>Confirm password</FormLabel>
//                 <FormControl>
//                   <div className="relative mt-1">
//                     <Input
//                       {...field}
//                       type={showConfirmPassword ? "text" : "password"}
//                       placeholder="Repeat your password"
//                       autoComplete="new-password"
//                       hasError={!!fieldState.error}
//                       disabled={isLoading || isSuccess}
//                       className="pr-11"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowConfirmPassword((v) => !v)}
//                       className={cn(
//                         "absolute right-3 top-1/2 -translate-y-1/2",
//                         "text-muted-foreground hover:text-foreground transition-colors duration-150",
//                         "focus-visible:outline-none focus-visible:text-foreground rounded-md p-0.5"
//                       )}
//                       aria-label={
//                         showConfirmPassword ? "Hide password" : "Show password"
//                       }
//                       tabIndex={0}
//                     >
//                       {showConfirmPassword ? (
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

//           {/* Accept terms */}
//           <FormField
//             control={form.control}
//             name="acceptTerms"
//             render={({ field, fieldState }) => (
//               <FormItem>
//                 <div className="flex items-start gap-2.5">
//                   <FormControl>
//                     <Checkbox
//                       id="acceptTerms"
//                       checked={field.value}
//                       onCheckedChange={field.onChange}
//                       disabled={isLoading || isSuccess}
//                       aria-label="Accept Terms of Service and Privacy Policy"
//                       className="mt-0.5"
//                     />
//                   </FormControl>
//                   <label
//                     htmlFor="acceptTerms"
//                     className={cn(
//                       "text-sm leading-relaxed cursor-pointer select-none transition-colors duration-150",
//                       fieldState.error
//                         ? "text-destructive"
//                         : "text-muted-foreground hover:text-foreground"
//                     )}
//                   >
//                     I agree to the{" "}
//                     <Link
//                       href="/terms"
//                       className="font-medium text-brand-600 hover:text-brand-500 underline underline-offset-2 transition-colors"
//                       onClick={(e) => e.stopPropagation()}
//                     >
//                       Terms of Service
//                     </Link>{" "}
//                     and{" "}
//                     <Link
//                       href="/privacy"
//                       className="font-medium text-brand-600 hover:text-brand-500 underline underline-offset-2 transition-colors"
//                       onClick={(e) => e.stopPropagation()}
//                     >
//                       Privacy Policy
//                     </Link>
//                   </label>
//                 </div>
//                 <FormMessage />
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
//                 <span>Creating your account…</span>
//               </>
//             ) : isSuccess ? (
//               <>
//                 <Check className="h-4 w-4" strokeWidth={3} />
//                 <span>Account created!</span>
//               </>
//             ) : (
//               <>
//                 <span>Create your account</span>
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
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, AlertCircle, Loader2, ArrowRight, UserPlus, CheckCircle2 } from "lucide-react";
import { signIn } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { SocialLogin } from "@/components/auth/social-login";

// ─── Schema ───────────────────────────────────────────────────────────────────

const registerSchema = z
  .object({
    name:            z.string().min(2, "Name must be at least 2 characters").max(50),
    email:           z.string().min(1, "Email is required").email("Enter a valid email"),
    password:        z.string().min(6, "Password must be at least 6 characters").max(100),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    acceptTerms:     z.boolean().refine((v) => v === true, { message: "You must accept the terms" }),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords don't match",
    path:    ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

// ─── Shared Input Styles ──────────────────────────────────────────────────────

const inputBase =
  "w-full bg-zinc-800/70 border rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

const inputNormal = `${inputBase} border-zinc-700 hover:border-zinc-600 focus:border-amber-500/60 focus:ring-amber-500/10`;
const inputError  = `${inputBase} border-red-500/60 focus:border-red-500/60 focus:ring-red-500/10`;

// ─── Password strength ────────────────────────────────────────────────────────

function getPasswordStrength(pw: string): { score: number; label: string; color: string } {
  if (!pw) return { score: 0, label: "", color: "" };
  let score = 0;
  if (pw.length >= 6)                      score++;
  if (pw.length >= 10)                     score++;
  if (/[A-Z]/.test(pw))                    score++;
  if (/[0-9]/.test(pw))                    score++;
  if (/[^A-Za-z0-9]/.test(pw))            score++;

  if (score <= 1) return { score, label: "Weak",   color: "bg-red-500"    };
  if (score <= 2) return { score, label: "Fair",   color: "bg-amber-500"  };
  if (score <= 3) return { score, label: "Good",   color: "bg-yellow-400" };
  return            { score, label: "Strong", color: "bg-emerald-500" };
}

// ─── Component ────────────────────────────────────────────────────────────────

export function RegisterForm() {
  const [showPw,      setShowPw]      = useState(false);
  const [showCpw,     setShowCpw]     = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSuccess,   setIsSuccess]   = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "", acceptTerms: false },
    mode: "onTouched",
  });

  const passwordValue = watch("password", "");
  const strength      = getPasswordStrength(passwordValue);

  async function onSubmit(values: RegisterFormValues) {
    setServerError(null);
    try {
      // 1. Register via your API
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:     values.name,
          email:    values.email,
          password: values.password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setServerError(data.message ?? "Registration failed. Please try again.");
        return;
      }

      // 2. Auto sign-in after registration
      const result = await signIn("credentials", {
        email:    values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        setServerError("Account created! Please sign in manually.");
        return;
      }

      setIsSuccess(true);
      setTimeout(() => { window.location.href = "/"; }, 1200);

    } catch {
      setServerError("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="space-y-5">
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

      {/* Success */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1,  y: 0  }}
            role="status"
            className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm"
          >
            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
            <p className="text-emerald-400 font-semibold">Account created! Redirecting…</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>

        {/* Full name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest">
            Full Name
          </label>
          <input
            {...register("name")}
            type="text"
            placeholder="John Doe"
            autoComplete="name"
            disabled={isSubmitting || isSuccess}
            className={errors.name ? inputError : inputNormal}
          />
          {errors.name && (
            <p className="text-xs text-red-400 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.name.message}
            </p>
          )}
        </div>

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
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest">
            Password
          </label>
          <div className="relative">
            <input
              {...register("password")}
              type={showPw ? "text" : "password"}
              placeholder="Min 6 characters"
              autoComplete="new-password"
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

          {/* Password strength bar */}
          {passwordValue && (
            <div className="space-y-1.5">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                      i < strength.score ? strength.color : "bg-zinc-700"
                    }`}
                  />
                ))}
              </div>
              <p className={`text-[11px] font-semibold ${
                strength.score <= 1 ? "text-red-400" :
                strength.score <= 2 ? "text-amber-400" :
                strength.score <= 3 ? "text-yellow-400" :
                "text-emerald-400"
              }`}>
                {strength.label} password
              </p>
            </div>
          )}

          {errors.password && (
            <p className="text-xs text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm password */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest">
            Confirm Password
          </label>
          <div className="relative">
            <input
              {...register("confirmPassword")}
              type={showCpw ? "text" : "password"}
              placeholder="Repeat your password"
              autoComplete="new-password"
              disabled={isSubmitting || isSuccess}
              className={`${errors.confirmPassword ? inputError : inputNormal} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowCpw((v) => !v)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors p-0.5 rounded-md"
              aria-label={showCpw ? "Hide" : "Show"}
            >
              {showCpw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-xs text-red-400 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Accept terms */}
        <div className="space-y-1.5">
          <div className="flex items-start gap-2.5">
            <input
              {...register("acceptTerms")}
              type="checkbox"
              id="acceptTerms"
              disabled={isSubmitting || isSuccess}
              className="w-4 h-4 mt-0.5 rounded border-zinc-600 bg-zinc-800 accent-amber-500 cursor-pointer disabled:opacity-50"
            />
            <label htmlFor="acceptTerms" className="text-sm text-zinc-500 cursor-pointer select-none leading-relaxed">
              I agree to the{" "}
              <a href="/terms"   className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">Terms</a>
              {" "}and{" "}
              <a href="/privacy" className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">Privacy Policy</a>
            </label>
          </div>
          {errors.acceptTerms && (
            <p className="text-xs text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" /> {errors.acceptTerms.message}
            </p>
          )}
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
              Creating account…
            </>
          ) : isSuccess ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Account created!
            </>
          ) : (
            <>
              <UserPlus className="h-4 w-4" />
              Create Account
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </motion.button>
      </form>
    </div>
  );
}