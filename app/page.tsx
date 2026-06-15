// // // // import Image from "next/image";

// // // // export default function Home() {
// // // //   return (
// // // //     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
// // // //       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
// // // //         <Image
// // // //           className="dark:invert"
// // // //           src="/next.svg"
// // // //           alt="Next.js logo"
// // // //           width={100}
// // // //           height={20}
// // // //           priority
// // // //         />
// // // //         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
// // // //           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
// // // //             To get started, edit the page.tsx file.
// // // //           </h1>
// // // //           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
// // // //             Looking for a starting point or more instructions? Head over to{" "}
// // // //             <a
// // // //               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // // //               className="font-medium text-zinc-950 dark:text-zinc-50"
// // // //             >
// // // //               Templates
// // // //             </a>{" "}
// // // //             or the{" "}
// // // //             <a
// // // //               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // // //               className="font-medium text-zinc-950 dark:text-zinc-50"
// // // //             >
// // // //               Learning
// // // //             </a>{" "}
// // // //             center.
// // // //           </p>
// // // //         </div>
// // // //         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
// // // //           <a
// // // //             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
// // // //             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // // //             target="_blank"
// // // //             rel="noopener noreferrer"
// // // //           >
// // // //             <Image
// // // //               className="dark:invert"
// // // //               src="/vercel.svg"
// // // //               alt="Vercel logomark"
// // // //               width={16}
// // // //               height={16}
// // // //             />
// // // //             Deploy Now
// // // //           </a>
// // // //           <a
// // // //             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
// // // //             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // // //             target="_blank"
// // // //             rel="noopener noreferrer"
// // // //           >
// // // //             Documentation
// // // //           </a>
// // // //         </div>
// // // //       </main>
// // // //     </div>
// // // //   );
// // // // }
// // // import { AuthWrapper } from '@/components/auth/auth-wrapper'
// // // import Link from "next/link";

// // // export default function HomePage() {
// // //   return (
// // //     <main className="min-h-screen flex items-center justify-center gap-4">
// // //       <Link
// // //         href="/login"
// // //         className="px-6 py-3 rounded-xl bg-black text-white"
// // //       >
// // //         Login
// // //       </Link>

// // //       <Link
// // //         href="/register"
// // //         className="px-6 py-3 rounded-xl border"
// // //       >
// // //         Register
// // //       </Link>
// // //     </main>
// // //   );
// // // }

// // import type { Metadata } from "next";
// // import { Navbar }             from "@/components/home/navbar";
// // import { HeroBanner }         from "@/components/home/hero-banner";
// // import { CategoriesSection }  from "@/components/home/categories-section";
// // import { FlashSale }          from "@/components/home/flash-sale";
// // import { FeaturedProducts }   from "@/components/home/featured-products";
// // import { BrandShowcase }      from "@/components/home/brand-showcase";
// // import { TrendingProducts }   from "@/components/home/trending-products";
// // import { TopDeals }           from "@/components/home/top-deals";
// // import { Testimonials }       from "@/components/home/testimonials";
// // import { Newsletter }         from "@/components/home/newsletter";
// // import { Footer }             from "@/components/home/footer";

// // export const metadata: Metadata = {
// //   title: "Aurum Store | Premium Online Shopping",
// //   description:
// //     "Shop the latest electronics, fashion, beauty & more. Free shipping on ₹999+. Easy returns. Exclusive deals every day.",
// //   keywords: ["ecommerce", "online shopping", "deals", "electronics", "fashion"],
// //   openGraph: {
// //     title: "Aurum Store | Premium Online Shopping",
// //     description: "Shop top brands at unbeatable prices.",
// //     type: "website",
// //   },
// // };

// // export default function HomePage() {
// //   return (
// //     <div className="min-h-screen bg-white">
// //       <Navbar />
// //       <main className="pt-[108px]"> {/* navbar (64) + announcement bar (20) + category bar (28) ≈ 108 */}
// //         <HeroBanner />
// //         <CategoriesSection />
// //         <FlashSale />
// //         <FeaturedProducts />
// //         <BrandShowcase />
// //         <TrendingProducts />
// //         <TopDeals />
// //         <Testimonials />
// //         <Newsletter />
// //       </main>
// //       <Footer />
// //     </div>
// //   );
// // }
// import { Navbar } from "@/components/home/navbar";
// import { HeroBanner } from "@/components/home/hero-banner";
// import { CategoriesSection } from "@/components/home/categories-section";
// import { FlashSale } from "@/components/home/flash-sale";
// import { FeaturedProducts } from "@/components/home/featured-products";
// import { BrandShowcase } from "@/components/home/brand-showcase";
// import type { Metadata } from "next";
// import { Footer } from "@/components/home/footer";
// import { TopDeals } from "@/components/home/top-deals";
// import { Testimonials } from "@/components/home/testimonials";
// import { Newsletter } from "@/components/home/newsletter";

// export const metadata: Metadata = {
//   title: "Aurum Store | Premium Online Shopping",
//   description:
//     "Shop top brands. Free shipping ₹999+. Genuine products. Easy returns.",
// };

// export default function HomePage() {
//   return (
//     <div className="min-h-screen bg-zinc-950">
//       <Navbar />
//       <main className="pt-[108px]">
//         <HeroBanner />
//         <CategoriesSection />
//         <FlashSale />
//         <FeaturedProducts />
//         <BrandShowcase />
//         <TopDeals />
//         <Testimonials />
//         <Newsletter/>
//       </main>
//       <Footer />
//     </div>
//   );
// }
import type { Metadata } from "next";
import { Navbar } from "@/components/home/navbar";
import { HeroBanner } from "@/components/home/hero-banner";
import { CategoriesSection } from "@/components/home/categories-section";
import { FlashSale } from "@/components/home/flash-sale";
import { FeaturedProducts } from "@/components/home/featured-products";
import { BrandShowcase } from "@/components/home/brand-showcase";
import { TopDeals } from "@/components/home/top-deals";
import { Testimonials } from "@/components/home/testimonials";
import { Newsletter } from "@/components/home/newsletter";
import { Footer } from "@/components/home/footer";
import { getHomepageData, EMPTY_HOMEPAGE_DATA } from "@/lib/home.service";

export const metadata: Metadata = {
  title: "Aurum Store | Premium Online Shopping",
  description:
    "Shop top brands. Free shipping ₹999+. Genuine products. Easy returns.",
  keywords: ["ecommerce", "online shopping", "deals", "electronics", "fashion"],
  openGraph: {
    title: "Aurum Store | Premium Online Shopping",
    description: "Shop top brands at unbeatable prices.",
    type: "website",
  },
};

// ── This page is a Server Component — fetches ONCE, passes as props ───────────
export default async function HomePage() {
  // ✅ Single API call — replaces 6+ individual component API calls
  const home = (await getHomepageData()) ?? EMPTY_HOMEPAGE_DATA;

  console.log("FLASH SALE", home?.flashSale);

  return (
    <div className="min-h-screen bg-zinc-950">
      <main className="pt-27">
        {/* Each section receives data as props — no internal API calls */}
        <HeroBanner data={home.hero} />
        <CategoriesSection categories={home.categories} />
        {/* <FlashSale         products={home.flashSale}     /> */}
        <FlashSale
          products={home.flashSale.products} // ✅ .products
          flashSaleEnd={home.flashSale.flashSaleEnd} // ✅ .flashSaleEnd
        />
        <FeaturedProducts products={home.featured} />
        <BrandShowcase brands={home.brands} />
        <TopDeals products={home.bestSellers} />
        <Testimonials />
        <Newsletter />
      </main>
    </div>
  );
}
