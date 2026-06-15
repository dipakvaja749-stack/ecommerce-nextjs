// import Link from "next/link";
// import {
//   ShoppingBag,
//   Star,
//   Shield,
//   Zap,
//   ArrowRight,
//   Package,
//   Truck,
//   RotateCcw,
// } from "lucide-react";

// interface AuthWrapperProps {
//   children: React.ReactNode;
//   mode: "login" | "register";
//   heading: string;
//   subheading: string;
// }

// const testimonials = [
//   {
//     quote:
//       "The most refined shopping experience I've ever encountered. Every detail is perfect.",
//     author: "Sofia Chen",
//     role: "Creative Director",
//     avatar: "SC",
//   },
//   {
//     quote:
//       "Aurum transformed how I discover luxury goods. Absolutely exceptional curation.",
//     author: "Marcus Aldridge",
//     role: "Art Collector",
//     avatar: "MA",
//   },
// ];

// const features = [
//   { icon: Package, label: "Curated Collections" },
//   { icon: Truck, label: "White-Glove Delivery" },
//   { icon: RotateCcw, label: "Effortless Returns" },
//   { icon: Shield, label: "Authenticity Guaranteed" },
// ];

// const stats = [
//   { value: "50K+", label: "Members" },
//   { value: "4.9★", label: "Rating" },
//   { value: "99%", label: "Satisfaction" },
// ];

// export function AuthWrapper({
//   children,
//   mode,           
//   heading,
//   subheading,
// }: AuthWrapperProps) {
//   return (
//     <div className="min-h-screen flex">
//       {/* ── Left Branding Panel ── */}
//       <div className="hidden lg:flex lg:w-[52%] xl:w-[55%] relative overflow-hidden auth-gradient noise-overlay flex-col justify-between p-10 xl:p-14">
//         {/* Ambient glow orbs */}
//         <div
//           className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
//           style={{
//             background:
//               "radial-gradient(circle, #f97316 0%, #ea580c 40%, transparent 70%)",
//           }}
//         />
//         <div
//           className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-10 blur-3xl pointer-events-none"
//           style={{
//             background:
//               "radial-gradient(circle, #fb923c 0%, #f97316 40%, transparent 70%)",
//           }}
//         />

//         {/* Grid pattern overlay */}
//         <div
//           className="absolute inset-0 opacity-[0.03] pointer-events-none"
//           style={{
//             backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
//             backgroundSize: "48px 48px",
//           }}
//         />

//         {/* Logo */}
//         <div className="relative z-10 flex items-center gap-2.5">
//           <div className="flex h-9 w-9 items-center justify-center rounded-xl brand-gradient shadow-brand-glow">
//             <ShoppingBag className="h-4.5 w-4.5 text-white" strokeWidth={2} />
//           </div>
//           <span className="font-display text-xl text-white tracking-tight">
//             Aurum
//           </span>
//         </div>

//         {/* Hero content */}
//         <div className="relative z-10 space-y-10">
//           <div className="space-y-5">
//             <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 backdrop-blur-sm">
//               <Star className="h-3.5 w-3.5 fill-brand-400 text-brand-400" />
//               <span className="text-xs font-medium text-white/80 tracking-wide">
//                 Trusted by 50,000+ members worldwide
//               </span>
//             </div>

//             <h1 className="text-4xl xl:text-5xl font-display text-white leading-[1.1] tracking-tight">
//               The premium{" "}
//               <span className="italic text-gradient">commerce</span>{" "}
//               experience.
//             </h1>

//             <p className="text-base text-white/50 leading-relaxed max-w-sm font-light">
//               Discover an elevated world of curated luxury goods, delivered with
//               unmatched care and precision.
//             </p>
//           </div>

//           {/* Features grid */}
//           <div className="grid grid-cols-2 gap-3">
//             {features.map(({ icon: Icon, label }) => (
//               <div
//                 key={label}
//                 className="flex items-center gap-2.5 rounded-xl glass-card px-3.5 py-3 group"
//               >
//                 <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-500/15 ring-1 ring-brand-500/20 group-hover:bg-brand-500/25 transition-colors duration-200">
//                   <Icon className="h-3.5 w-3.5 text-brand-400" />
//                 </div>
//                 <span className="text-xs font-medium text-white/70">
//                   {label}
//                 </span>
//               </div>
//             ))}
//           </div>

//           {/* Testimonial */}
//           <div className="rounded-2xl glass-card p-5 space-y-4">
//             <div className="flex gap-0.5">
//               {[...Array(5)].map((_, i) => (
//                 <Star
//                   key={i}
//                   className="h-3.5 w-3.5 fill-brand-400 text-brand-400"
//                 />
//               ))}
//             </div>
//             <p className="text-sm text-white/75 leading-relaxed font-light italic">
//               &ldquo;{testimonials[mode === "login" ? 0 : 1].quote}&rdquo;
//             </p>
//             <div className="flex items-center gap-3">
//               <div className="flex h-8 w-8 items-center justify-center rounded-full brand-gradient text-xs font-bold text-white">
//                 {testimonials[mode === "login" ? 0 : 1].avatar}
//               </div>
//               <div>
//                 <p className="text-xs font-semibold text-white/90">
//                   {testimonials[mode === "login" ? 0 : 1].author}
//                 </p>
//                 <p className="text-xs text-white/40">
//                   {testimonials[mode === "login" ? 0 : 1].role}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Stats row */}
//         <div className="relative z-10 flex items-center gap-8 pt-4 border-t border-white/8">
//           {stats.map(({ value, label }) => (
//             <div key={label} className="space-y-0.5">
//               <p className="text-lg font-semibold text-white">{value}</p>
//               <p className="text-xs text-white/40">{label}</p>
//             </div>
//           ))}
//           <div className="ml-auto flex items-center gap-1.5 text-xs text-white/30">
//             <Zap className="h-3 w-3 text-brand-500" />
//             <span>Powered by AI</span>
//           </div>
//         </div>
//       </div>

//       {/* ── Right Form Panel ── */}
//       <div className="flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8 lg:px-12 xl:px-16 bg-background">
//         {/* Mobile logo */}
//         <Link
//           href="/"
//           className="flex lg:hidden items-center gap-2 mb-8 self-start"
//         >
//           <div className="flex h-8 w-8 items-center justify-center rounded-xl brand-gradient">
//             <ShoppingBag className="h-4 w-4 text-white" strokeWidth={2} />
//           </div>
//           <span className="font-display text-lg text-foreground tracking-tight">
//             Aurum
//           </span>
//         </Link>

//         <div className="w-full max-w-[400px] space-y-7">
//           {/* Form header */}
//           <div className="space-y-2 form-slide-in">
//             <h2 className="text-3xl font-display text-foreground tracking-tight">
//               {heading}
//             </h2>
//             <p className="text-sm text-muted-foreground">{subheading}</p>
//           </div>

//           {/* Form content */}
//           <div className="form-slide-in-delay-1">{children}</div>

//           {/* Switch mode link */}
//           <p className="text-center text-sm text-muted-foreground form-slide-in-delay-2">
//             {mode === "login" ? (
//               <>
//                 Don&apos;t have an account?{" "}
//                 <Link
//                   href="/register"
//                   className="font-semibold text-brand-600 hover:text-brand-500 transition-colors duration-150 inline-flex items-center gap-0.5 group"
//                 >
//                   Sign up
//                   <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
//                 </Link>
//               </>
//             ) : (
//               <>
//                 Already have an account?{" "}
//                 <Link
//                   href="/login"
//                   className="font-semibold text-brand-600 hover:text-brand-500 transition-colors duration-150 inline-flex items-center gap-0.5 group"
//                 >
//                   Sign in
//                   <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
//                 </Link>
//               </>
//             )}
//           </p>

//           {/* Footer */}
//           <p className="text-center text-xs text-muted-foreground/60 form-slide-in-delay-3">
//             By continuing, you agree to our{" "}
//             <Link
//               href="/terms"
//               className="hover:text-foreground transition-colors underline underline-offset-2"
//             >
//               Terms
//             </Link>{" "}
//             &{" "}
//             <Link
//               href="/privacy"
//               className="hover:text-foreground transition-colors underline underline-offset-2"
//             >
//               Privacy Policy
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
import Link from "next/link";
import {
  ShoppingBag, Star, Shield, Zap,
  ArrowRight, Package, Truck, RotateCcw,
} from "lucide-react";

interface AuthWrapperProps {
  children:   React.ReactNode;
  mode:       "login" | "register";
  heading:    string;
  subheading: string;
}

const TESTIMONIALS = [
  {
    quote:  "The most refined shopping experience I've ever encountered. Every detail is perfect.",
    author: "Sofia Chen",
    role:   "Creative Director",
    avatar: "SC",
  },
  {
    quote:  "Aurum transformed how I discover luxury goods. Absolutely exceptional curation.",
    author: "Marcus Aldridge",
    role:   "Art Collector",
    avatar: "MA",
  },
];

const FEATURES = [
  { icon: Package,  label: "Curated Collections"    },
  { icon: Truck,    label: "White-Glove Delivery"   },
  { icon: RotateCcw,label: "Effortless Returns"     },
  { icon: Shield,   label: "Authenticity Guaranteed"},
];

const STATS = [
  { value: "50K+", label: "Members"      },
  { value: "4.9★", label: "Rating"       },
  { value: "99%",  label: "Satisfaction" },
];

export function AuthWrapper({
  children,
  mode,
  heading,
  subheading,
}: AuthWrapperProps) {
  const t = TESTIMONIALS[mode === "login" ? 0 : 1];

  return (
    <div className="min-h-screen flex bg-zinc-950">

      {/* ── Left Branding Panel ──────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[52%] xl:w-[55%] relative overflow-hidden flex-col justify-between p-10 xl:p-14 bg-zinc-900 border-r border-zinc-800">

        {/* Ambient glow orbs */}
        <div className="absolute top-[-8%] right-[-6%] w-[480px] h-[480px] rounded-full opacity-25 blur-3xl pointer-events-none bg-amber-500/30" />
        <div className="absolute bottom-[-12%] left-[-8%] w-[560px] h-[560px] rounded-full opacity-15 blur-3xl pointer-events-none bg-amber-600/20" />

        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 shadow-lg shadow-amber-500/30">
            <ShoppingBag className="h-4.5 w-4.5 text-zinc-900" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-black text-white tracking-tight">Aurum</span>
        </div>

        {/* Hero content */}
        <div className="relative z-10 space-y-10">
          <div className="space-y-5">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3.5 py-1.5">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-semibold text-amber-300 tracking-wide">
                Trusted by 50,000+ members worldwide
              </span>
            </div>

            <h1 className="text-4xl xl:text-5xl font-black text-white leading-[1.1] tracking-tight">
              The premium{" "}
              <span className="italic text-amber-400">commerce</span>{" "}
              experience.
            </h1>

            <p className="text-base text-zinc-400 leading-relaxed max-w-sm font-light">
              Discover an elevated world of curated luxury goods, delivered with
              unmatched care and precision.
            </p>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-2 gap-3">
            {FEATURES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-xl bg-zinc-800/60 border border-zinc-700/50 hover:border-amber-500/30 px-3.5 py-3 group transition-all duration-200"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/15 ring-1 ring-amber-500/20 group-hover:bg-amber-500/25 transition-colors duration-200">
                  <Icon className="h-3.5 w-3.5 text-amber-400" />
                </div>
                <span className="text-xs font-medium text-zinc-300">{label}</span>
              </div>
            ))}
          </div>

          {/* Testimonial card */}
          <div className="rounded-2xl bg-zinc-800/50 border border-zinc-700/60 p-5 space-y-4">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed font-light italic">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500 text-xs font-black text-zinc-900 shadow-md shadow-amber-500/20">
                {t.avatar}
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-100">{t.author}</p>
                <p className="text-xs text-zinc-500">{t.role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="relative z-10 flex items-center gap-8 pt-5 border-t border-zinc-800">
          {STATS.map(({ value, label }) => (
            <div key={label} className="space-y-0.5">
              <p className="text-lg font-black text-white">{value}</p>
              <p className="text-xs text-zinc-500">{label}</p>
            </div>
          ))}
          <div className="ml-auto flex items-center gap-1.5 text-xs text-zinc-600">
            <Zap className="h-3 w-3 text-amber-500" />
            <span>Powered by AI</span>
          </div>
        </div>
      </div>

      {/* ── Right Form Panel ─────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8 lg:px-12 xl:px-16 bg-zinc-950">

        {/* Mobile logo */}
        <Link href="/" className="flex lg:hidden items-center gap-2 mb-8 self-start">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 shadow-lg shadow-amber-500/30">
            <ShoppingBag className="h-4 w-4 text-zinc-900" strokeWidth={2.5} />
          </div>
          <span className="font-black text-lg text-white tracking-tight">Aurum</span>
        </Link>

        <div className="w-full max-w-[400px] space-y-7">

          {/* Heading */}
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-zinc-100 tracking-tight">{heading}</h2>
            <p className="text-sm text-zinc-500">{subheading}</p>
          </div>

          {/* Form slot */}
          <div>{children}</div>

          {/* Switch mode */}
          <p className="text-center text-sm text-zinc-500">
            {mode === "login" ? (
              <>
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="font-bold text-amber-400 hover:text-amber-300 transition-colors inline-flex items-center gap-0.5 group"
                >
                  Sign up
                  <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-bold text-amber-400 hover:text-amber-300 transition-colors inline-flex items-center gap-0.5 group"
                >
                  Sign in
                  <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                </Link>
              </>
            )}
          </p>

          {/* Footer */}
          <p className="text-center text-xs text-zinc-700">
            By continuing, you agree to our{" "}
            <Link href="/terms"   className="hover:text-zinc-400 transition-colors underline underline-offset-2">Terms</Link>
            {" "}&{" "}
            <Link href="/privacy" className="hover:text-zinc-400 transition-colors underline underline-offset-2">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </div>
  );
}