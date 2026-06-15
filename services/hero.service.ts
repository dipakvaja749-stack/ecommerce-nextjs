// // // import { HeroRepository } from "@/repositories/hero.repository";

// // // export class HeroService {

// // //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
// // //   static async createHero(data: any) {
// // //     return await HeroRepository.create(data);
// // //   }

// // //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
// // //   static async updateHero(id: string, data: any) {
// // //     return await HeroRepository.update(id, data);
// // //   }

// // //   static async deleteHero(id: string) {
// // //     return await HeroRepository.delete(id);
// // //   }

// // //   static async getAdminHeroes() {
// // //     return await HeroRepository.findAllAdmin();
// // //   }

// // //   static async getActiveHeroes() {
// // //     const now = new Date();
// // //     return await HeroRepository.findActive(now);
// // //   }
// // // }
// // import { HeroRepository } from "@/repositories/hero.repository";

// // export class HeroService {

// //   static async createHero(data: unknown) {
// //     return HeroRepository.create(data);
// //   }

// //   static async updateHero(
// //     id: string,
// //     data: unknown
// //   ) {
// //     return HeroRepository.update(
// //       id,
// //       data
// //     );
// //   }

// //   static async deleteHero(id: string) {
// //     return HeroRepository.delete(id);
// //   }

// //   static async getAdminHeroes() {
// //     return HeroRepository.findAllAdmin();
// //   }
// // }
// import { HeroRepository } from "@/repositories/hero.repository";

// export class HeroService {

//   // ✅ Public Active Heroes
//   static async getActiveHeroes() {

//     return await HeroRepository.getActiveHeroes();
//   }

//   // ✅ Admin All Heroes
//   static async getAdminHeroes() {

//     const banners =
//       await HeroRepository.getAllHeroes();

//     // ✅ Stats
//     const stats = {
//       total: banners.length,

//       active:
//         banners.filter(
//           (b) => b.isActive
//         ).length,

//       inactive:
//         banners.filter(
//           (b) => !b.isActive
//         ).length,
//     };

//     return {
//       banners,
//       stats,
//     };
//   }

//   // ✅ Create Hero
//   static async createHero(data: {
//     title: string;
//     subtitle?: string;
//     image: string;
//     link?: string;
//     type: string;
//     priority?: number;
//     isActive?: boolean;
//   }) {

//     return await HeroRepository.createHero({
//       ...data,
//       priority: data.priority || 0,
//       isActive: data.isActive ?? true,
//     });
//   }
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   static async updateHero(id: string, data: any) {
//   return HeroRepository.updateHero(id, data);
// }

// static async toggleHero(id: string) {
//   return HeroRepository.toggleHero(id);
// }

// static async deleteHero(id: string) {
//   return HeroRepository.deleteHero(id);
// }
// }
import { HeroRepository } from "@/repositories/hero.repository";
import { getRedisClient } from "@/app/lib/redis";

export class HeroService {

  /**
   * PUBLIC ACTIVE HEROES
   */
  static async getActiveHeroes() {
    const redis =
      await getRedisClient();

    const cacheKey =
      "hero:active";

    const cachedHeroes =
      await redis.get(cacheKey);

    if (cachedHeroes) {
      console.log(
        "✅ Heroes fetched from Redis"
      );

      return JSON.parse(
        cachedHeroes
      );
    }

    console.log(
      "✅ Heroes fetched from Database"
    );

    const heroes =
      await HeroRepository.getActiveHeroes();

    await redis.set(
      cacheKey,
      JSON.stringify(heroes),
      {
        EX: 300,
      }
    );

    return heroes;
  }

  /**
   * ADMIN HEROES
   */
  static async getAdminHeroes() {
    const banners =
      await HeroRepository.getAllHeroes();

    const stats = {
      total: banners.length,

      active:
        banners.filter(
          (b) => b.isActive
        ).length,

      inactive:
        banners.filter(
          (b) => !b.isActive
        ).length,
    };

    return {
      banners,
      stats,
    };
  }

  /**
   * CREATE HERO
   */
  static async createHero(data: {
    title: string;
    subtitle?: string;
    image: string;
    link?: string;
    type: string;
    priority?: number;
    isActive?: boolean;
  }) {
    const hero =
      await HeroRepository.createHero({
        ...data,
        priority:
          data.priority || 0,
        isActive:
          data.isActive ?? true,
      });

    const redis =
      await getRedisClient();

    await Promise.all([
      redis.del("hero:active"),
      redis.del("homepage:data"),
    ]);

    console.log(
      "🗑️ Hero Cache Cleared"
    );

    return hero;
  }

  /**
   * UPDATE HERO
   */
  static async updateHero(
    id: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: any
  ) {
    const hero =
      await HeroRepository.updateHero(
        id,
        data
      );

    const redis =
      await getRedisClient();

    await Promise.all([
      redis.del("hero:active"),
      redis.del("homepage:data"),
    ]);

    console.log(
      "🗑️ Hero Cache Cleared"
    );

    return hero;
  }

  /**
   * TOGGLE HERO
   */
  static async toggleHero(
    id: string
  ) {
    const hero =
      await HeroRepository.toggleHero(
        id
      );

    const redis =
      await getRedisClient();

    await Promise.all([
      redis.del("hero:active"),
      redis.del("homepage:data"),
    ]);

    console.log(
      "🗑️ Hero Cache Cleared"
    );

    return hero;
  }

  /**
   * DELETE HERO
   */
  static async deleteHero(
    id: string
  ) {
    const hero =
      await HeroRepository.deleteHero(
        id
      );

    const redis =
      await getRedisClient();

    await Promise.all([
      redis.del("hero:active"),
      redis.del("homepage:data"),
    ]);

    console.log(
      "🗑️ Hero Cache Cleared"
    );

    return hero;
  }
}