// import type { HomepageData } from "@/types/home";
// import axios from "axios";

// // ─── Cache duration: revalidate every 5 minutes ───────────────────────────────

// const REVALIDATE = 300;

// export async function getHomepageData() {
//   try {
//     // const response = await axios.get(
//     //   `${process.env.NEXT_PUBLIC_API_URL}/api/home`
//     // );
//     const response = await axios.get(
//   "http://localhost:3000/api/home"
// );

//     return response.data.data;
//   } catch (error) {
//     console.error(
//       "Homepage API Error:",
//       error
//     );

//     return null;
//   }
// }

// // ─── Fallback empty data (used when API fails) ────────────────────────────────

// export const EMPTY_HOMEPAGE_DATA: HomepageData = {
//   hero:        [],
//   flashSale:   [],
//   featured:    [],
//   trending:    [],
//   bestSellers: [],
//   newArrivals: [],
//   categories:  [],
//   brands:      [],
// };
import type { HomepageData } from "@/types/home";
import axios from "axios";

const REVALIDATE = 300;

export async function getHomepageData(): Promise<HomepageData | null> {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/api/home`
    );

    return response.data.data ?? null;

  } catch (error) {
    console.error("Homepage API Error:", error);
    return null;
  }
}

export const EMPTY_HOMEPAGE_DATA: HomepageData = {
  hero:        [],
  flashSale:   { products: [], flashSaleEnd: null },
  featured:    [],
  trending:    [],
  bestSellers: [],
  newArrivals: [],
  categories:  [],
  brands:      [],
};