// "use client";

// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Separator } from "@/components/ui/Separator";

// function GoogleIcon() {
//   return (
//     <svg
//       width="18"
//       height="18"
//       viewBox="0 0 18 18"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       aria-hidden="true"
//     >
//       <path
//         d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
//         fill="#4285F4"
//       />
//       <path
//         d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z"
//         fill="#34A853"
//       />
//       <path
//         d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
//         fill="#FBBC05"
//       />
//       <path
//         d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
//         fill="#EA4335"
//       />
//     </svg>
//   );
// }

// function GitHubIcon() {
//   return (
//     <svg
//       width="18"
//       height="18"
//       viewBox="0 0 24 24"
//       fill="currentColor"
//       xmlns="http://www.w3.org/2000/svg"
//       aria-hidden="true"
//     >
//       <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
//     </svg>
//   );
// }

// interface SocialLoginProps {
//   isLoading?: boolean;
// }

// export function SocialLogin({ isLoading = false }: SocialLoginProps) {
//   const [googleLoading, setGoogleLoading] = useState(false);
//   const [githubLoading, setGithubLoading] = useState(false);

//   const handleGoogleLogin = async () => {
//     setGoogleLoading(true);
//     try {
//       // Implement Google OAuth here
//       await new Promise((resolve) => setTimeout(resolve, 1500));
//     } finally {
//       setGoogleLoading(false);
//     }
//   };

//   const handleGithubLogin = async () => {
//     setGithubLoading(true);
//     try {
//       // Implement GitHub OAuth here
//       await new Promise((resolve) => setTimeout(resolve, 1500));
//     } finally {
//       setGithubLoading(false);
//     }
//   };

//   return (
//     <div className="space-y-4">
//       <div className="grid grid-cols-2 gap-3">
//         <Button
//           variant="social"
//           size="default"
//           onClick={handleGoogleLogin}
//           disabled={isLoading || googleLoading || githubLoading}
//           aria-label="Continue with Google"
//           className="h-11 text-sm font-medium"
//         >
//           {googleLoading ? (
//             <LoadingSpinner />
//           ) : (
//             <>
//               <GoogleIcon />
//               <span>Google</span>
//             </>
//           )}
//         </Button>

//         <Button
//           variant="social"
//           size="default"
//           onClick={handleGithubLogin}
//           disabled={isLoading || googleLoading || githubLoading}
//           aria-label="Continue with GitHub"
//           className="h-11 text-sm font-medium"
//         >
//           {githubLoading ? (
//             <LoadingSpinner />
//           ) : (
//             <>
//               <GitHubIcon />
//               <span>GitHub</span>
//             </>
//           )}
//         </Button>
//       </div>

//       <div className="flex items-center gap-3">
//         <Separator className="flex-1" />
//         <span className="text-xs font-medium text-muted-foreground px-1 shrink-0">
//           or continue with email
//         </span>
//         <Separator className="flex-1" />
//       </div>
//     </div>
//   );
// }

// function LoadingSpinner() {
//   return (
//     <svg
//       className="animate-spin h-4 w-4 text-muted-foreground"
//       xmlns="http://www.w3.org/2000/svg"
//       fill="none"
//       viewBox="0 0 24 24"
//       aria-hidden="true"
//     >
//       <circle
//         className="opacity-25"
//         cx="12"
//         cy="12"
//         r="10"
//         stroke="currentColor"
//         strokeWidth="4"
//       />
//       <path
//         className="opacity-75"
//         fill="currentColor"
//         d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
//       />
//     </svg>
//   );
// }
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

interface SocialLoginProps {
  isLoading: boolean;
}

export function SocialLogin({ isLoading }: SocialLoginProps) {
  const [googleBusy, setGoogleBusy] = useState(false);
  const [githubBusy, setGithubBusy] = useState(false);

  const handleGoogle = async () => {
    setGoogleBusy(true);
    try {
      await signIn("google", { callbackUrl: "/" });
    } finally {
      setGoogleBusy(false);
    }
  };

  const handleGithub = async () => {
    setGithubBusy(true);
    try {
      await signIn("github", { callbackUrl: "/" });
    } finally {
      setGithubBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      {/* Google */}
      <button
        type="button"
        onClick={handleGoogle}
        disabled={isLoading || googleBusy || githubBusy}
        className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-600 text-zinc-200 font-semibold text-sm rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        {googleBusy ? (
          <span className="w-4 h-4 border-2 border-zinc-600 border-t-zinc-300 rounded-full animate-spin" />
        ) : (
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
        )}
        Continue with Google
      </button>

      {/* GitHub */}
      <button
        type="button"
        onClick={handleGithub}
        disabled={isLoading || googleBusy || githubBusy}
        className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-600 text-zinc-200 font-semibold text-sm rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {githubBusy ? (
          <span className="w-4 h-4 border-2 border-zinc-600 border-t-zinc-300 rounded-full animate-spin" />
        ) : (
          <svg className="w-4 h-4 shrink-0 fill-zinc-200" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
        )}
        Continue with GitHub
      </button>

      {/* Divider */}
      <div className="relative flex items-center gap-3 py-1">
        <div className="flex-1 h-px bg-zinc-800" />
        <span className="text-xs text-zinc-600 font-medium">or continue with email</span>
        <div className="flex-1 h-px bg-zinc-800" />
      </div>
    </div>
  );
}