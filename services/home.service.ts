// import { homeRepository } from "@/repositories/home.repository";

// export class HomeService {
//   async getHomepageData() {
//     return await homeRepository.getHomepageData();
//   }
// }

// export const homeService =
//   new HomeService();
import { homeRepository } from "@/repositories/home.repository";
import { getRedisClient } from "@/app/lib/redis";

export class HomeService {
  async getHomepageData() {
    const redis = await getRedisClient();

    const cacheKey = "homepage:data";

    const cachedData =
      await redis.get(cacheKey);

    if (cachedData) {
      console.log(
        "✅ Homepage fetched from Redis"
      );

      return JSON.parse(cachedData);
    }

    console.log(
      "✅ Homepage fetched from Database"
    );

    const data =
      await homeRepository.getHomepageData();

    await redis.set(
      cacheKey,
      JSON.stringify(data),
      {
        EX: 300, // 5 minutes
      }
    );

    return data;
  }
}

export const homeService =
  new HomeService();