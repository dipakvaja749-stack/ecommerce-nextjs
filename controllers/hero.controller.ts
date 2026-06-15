// // // // import { NextRequest, NextResponse } from "next/server";

// // // // import { HeroService } from "@/services/hero.service";

// // // // import { heroSchema } from "@/validations/hero.validation";

// // // // export class HeroController {

// // // //   // =========================
// // // //   // GET ACTIVE HEROES
// // // //   // =========================
// // // //   static async getHeroes() {

// // // //     try {

// // // //       const heroes =
// // // //         await HeroService.getActiveHeroes();

// // // //       return NextResponse.json({
// // // //         success: true,
// // // //         data: heroes,
// // // //       });

// // // //     } catch {

// // // //       return NextResponse.json(
// // // //         {
// // // //           success: false,
// // // //           message: "Failed to fetch heroes",
// // // //         },
// // // //         {
// // // //           status: 500,
// // // //         }
// // // //       );
// // // //     }
// // // //   }

// // // //   // =========================
// // // //   // GET ADMIN HEROES
// // // //   // =========================
// // // //   static async getAdminHeroes() {

// // // //     try {

// // // //       const heroes =
// // // //         await HeroService.getAdminHeroes();

// // // //       return NextResponse.json({
// // // //         success: true,
// // // //         data: heroes,
// // // //       });

// // // //     } catch {

// // // //       return NextResponse.json(
// // // //         {
// // // //           success: false,
// // // //           message: "Failed to fetch admin heroes",
// // // //         },
// // // //         {
// // // //           status: 500,
// // // //         }
// // // //       );
// // // //     }
// // // //   }

// // // //   // =========================
// // // //   // CREATE HERO
// // // //   // =========================
// // // //   static async createHero(
// // // //     req: NextRequest
// // // //   ) {

// // // //     try {

// // // //       const body =
// // // //         await req.json();

// // // //       const validatedData =
// // // //         heroSchema.parse(body);

// // // //       const hero =
// // // //         await HeroService.createHero({
// // // //           ...validatedData,

// // // //           startDate: validatedData.startDate
// // // //             ? new Date(validatedData.startDate)
// // // //             : null,

// // // //           endDate: validatedData.endDate
// // // //             ? new Date(validatedData.endDate)
// // // //             : null,
// // // //         });

// // // //       return NextResponse.json(
// // // //         {
// // // //           success: true,
// // // //           message: "Hero created successfully",
// // // //           data: hero,
// // // //         },
// // // //         {
// // // //           status: 201,
// // // //         }
// // // //       );

// // // //     } catch (error) {

// // // //       return NextResponse.json(
// // // //         {
// // // //           success: false,
// // // //           message:
// // // //             error instanceof Error
// // // //               ? error.message
// // // //               : "Failed to create hero",
// // // //         },
// // // //         {
// // // //           status: 500,
// // // //         }
// // // //       );
// // // //     }
// // // //   }

// // // //   // =========================
// // // //   // UPDATE HERO
// // // //   // =========================
// // // //   static async updateHero(
// // // //     req: NextRequest,
// // // //     id: string
// // // //   ) {

// // // //     try {

// // // //       const body =
// // // //         await req.json();

// // // //       const validatedData =
// // // //         heroSchema.partial().parse(body);

// // // //       const hero =
// // // //         await HeroService.updateHero(
// // // //           id,
// // // //           {
// // // //             ...validatedData,

// // // //             startDate: validatedData.startDate
// // // //               ? new Date(validatedData.startDate)
// // // //               : undefined,

// // // //             endDate: validatedData.endDate
// // // //               ? new Date(validatedData.endDate)
// // // //               : undefined,
// // // //           }
// // // //         );

// // // //       return NextResponse.json({
// // // //         success: true,
// // // //         message: "Hero updated successfully",
// // // //         data: hero,
// // // //       });

// // // //     } catch (error) {

// // // //       return NextResponse.json(
// // // //         {
// // // //           success: false,
// // // //           message:
// // // //             error instanceof Error
// // // //               ? error.message
// // // //               : "Failed to update hero",
// // // //         },
// // // //         {
// // // //           status: 500,
// // // //         }
// // // //       );
// // // //     }
// // // //   }

// // // //   // =========================
// // // //   // DELETE HERO
// // // //   // =========================
// // // //   static async deleteHero(
// // // //     id: string
// // // //   ) {

// // // //     try {

// // // //       await HeroService.deleteHero(id);

// // // //       return NextResponse.json({
// // // //         success: true,
// // // //         message: "Hero deleted successfully",
// // // //       });

// // // //     } catch {

// // // //       return NextResponse.json(
// // // //         {
// // // //           success: false,
// // // //           message: "Failed to delete hero",
// // // //         },
// // // //         {
// // // //           status: 500,
// // // //         }
// // // //       );
// // // //     }
// // // //   }
// // // // }
// // // import { NextResponse } from "next/server";

// // // import { HeroService } from "@/services/hero.service";

// // // export class HeroController {

// // //   static async getHeroes() {

// // //     try {

// // //       const heroes =
// // //         await HeroService.getAdminHeroes();

// // //       const stats = {
// // //         total: heroes.length,

// // //         active: heroes.filter(
// // //           (hero) => hero.isActive
// // //         ).length,

// // //         inactive: heroes.filter(
// // //           (hero) => !hero.isActive
// // //         ).length,

// // //         scheduled: heroes.filter(
// // //           (hero) =>
// // //             hero.startDate &&
// // //             new Date(hero.startDate) > new Date()
// // //         ).length,
// // //       };

// // //       return NextResponse.json({
// // //         success: true,
// // //         banners: heroes,
// // //         stats,
// // //       });

// // //     } catch (error) {

// // //       console.log(error);

// // //       return NextResponse.json(
// // //         {
// // //           success: false,
// // //           message: "Failed to fetch heroes",
// // //         },
// // //         {
// // //           status: 500,
// // //         }
// // //       );
// // //     }
// // //   }
// // // }
// // import { NextRequest, NextResponse } from "next/server";

// // import { HeroService } from "@/services/hero.service";

// // export class HeroController {

// //   static async getAdminHeroes() {

// //     try {

// //       const banners =
// //         await HeroService.getAdminHeroes();

// //       const stats = {
// //         total: banners.length,

// //         active: banners.filter(
// //           (b) => b.isActive
// //         ).length,

// //         inactive: banners.filter(
// //           (b) => !b.isActive
// //         ).length,

// //         scheduled: banners.filter(
// //           (b) =>
// //             b.startDate &&
// //             new Date(b.startDate) > new Date()
// //         ).length,
// //       };

// //       return NextResponse.json({
// //         success: true,
// //         banners,
// //         stats,
// //       });

// //     } catch {

// //       return NextResponse.json(
// //         {
// //           success: false,
// //           message: "Failed to fetch banners",
// //         },
// //         {
// //           status: 500,
// //         }
// //       );
// //     }
// //   }

// //   static async createHero(
// //     req: NextRequest
// //   ) {

// //     try {

// //       const body =
// //         await req.json();

// //       const banner =
// //         await HeroService.createHero(body);

// //       return NextResponse.json({
// //         success: true,
// //         banner,
// //       });

// //     } catch {

// //       return NextResponse.json(
// //         {
// //           success: false,
// //           message: "Failed to create banner",
// //         },
// //         {
// //           status: 500,
// //         }
// //       );
// //     }
// //   }

// //   static async updateHero(
// //     req: NextRequest,
// //     id: string
// //   ) {

// //     try {

// //       const body =
// //         await req.json();

// //       const banner =
// //         await HeroService.updateHero(
// //           id,
// //           body
// //         );

// //       return NextResponse.json({
// //         success: true,
// //         banner,
// //       });

// //     } catch {

// //       return NextResponse.json(
// //         {
// //           success: false,
// //           message: "Failed to update banner",
// //         },
// //         {
// //           status: 500,
// //         }
// //       );
// //     }
// //   }

// //   static async toggleHero(
// //     req: NextRequest,
// //     id: string
// //   ) {

// //     try {

// //       const body =
// //         await req.json();

// //       const banner =
// //         await HeroService.updateHero(
// //           id,
// //           {
// //             isActive: body.isActive,
// //           }
// //         );

// //       return NextResponse.json({
// //         success: true,
// //         banner,
// //       });

// //     } catch {

// //       return NextResponse.json(
// //         {
// //           success: false,
// //           message: "Failed to toggle banner",
// //         },
// //         {
// //           status: 500,
// //         }
// //       );
// //     }
// //   }

// //   static async deleteHero(
// //     id: string
// //   ) {

// //     try {

// //       await HeroService.deleteHero(id);

// //       return NextResponse.json({
// //         success: true,
// //       });

// //     } catch {

// //       return NextResponse.json(
// //         {
// //           success: false,
// //           message: "Failed to delete banner",
// //         },
// //         {
// //           status: 500,
// //         }
// //       );
// //     }
// //   }
// // }
// import { NextRequest, NextResponse } from "next/server";

// import { HeroService } from "@/services/hero.service";

// export class HeroController {

//   static async getHeroes() {

//     try {

//       const banners =
//         await HeroService.getAdminHeroes();

//       return NextResponse.json({
//         success: true,
//         banners,
//       });

//     } catch (error) {

//       console.log(error);

//       return NextResponse.json(
//         {
//           success: false,
//           message: "Failed to fetch heroes",
//         },
//         {
//           status: 500,
//         }
//       );

//     }

//   }

//   static async getAdminHeroes() {

//     try {

//       const data =
//         await HeroService.getAdminHeroes();

//       return NextResponse.json({
//         success: true,
//         ...data,
//       });

//     } catch (error) {

//       console.log(error);

//       return NextResponse.json(
//         {
//           success: false,
//           message: "Failed to fetch admin heroes",
//         },
//         {
//           status: 500,
//         }
//       );

//     }

//   }

// }



import { NextRequest, NextResponse } from "next/server";

import { HeroService } from "@/services/hero.service";

export class HeroController {

  // ✅ PUBLIC HERO API
  static async getHeroes() {

    try {

      const heroes =
        await HeroService.getActiveHeroes();

      return NextResponse.json({
        success: true,
        data: heroes,
      });

    } catch (error) {

      console.error("Get Heroes Error:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Failed to fetch heroes",
        },
        {
          status: 500,
        }
      );
    }
  }

  // ✅ ADMIN HERO API
  static async getAdminHeroes() {

    try {

      const data =
        await HeroService.getAdminHeroes();

      return NextResponse.json({
        success: true,
        banners: data.banners,
        stats: data.stats,
      });

    } catch (error) {

      console.error(error);

      return NextResponse.json(
        {
          success: false,
          message: "Failed to fetch admin heroes",
        },
        {
          status: 500,
        }
      );
    }
  }

  static async createHero(
    req: NextRequest
  ) {

    try {

      const body =
        await req.json();

      const hero =
        await HeroService.createHero(body);

      return NextResponse.json({
        success: true,
        banner: hero,
      });

    } catch (error) {

      console.error(error);

      return NextResponse.json(
        {
          success: false,
          message: "Failed to create hero",
        },
        {
          status: 500,
        }
      );
    }
  }
  static async updateHero(req: NextRequest, id: string) {
  try {
    const body = await req.json();

    const hero = await HeroService.updateHero(id, body);

    return NextResponse.json({
      success: true,
      data: hero,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to update hero" },
      { status: 500 }
    );
  }
}
static async toggleHero(req: NextRequest, id: string) {
  try {
    const hero = await HeroService.toggleHero(id);

    return NextResponse.json({
      success: true,
      data: hero,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to toggle hero" },
      { status: 500 }
    );
  }
}
// static async deleteHero(id: string) {
//   try {
//     await HeroService.deleteHero(id);

//     return NextResponse.json({
//       success: true,
//       message: "Hero deleted",
//     });
//   } catch (error) {
//     return NextResponse.json(
//       { success: false, message: "Failed to delete hero" },
//       { status: 500 }
//     );
//   }
// }
static async deleteHero(id: string) {
  try {
    const result = await HeroService.deleteHero(id);

    return NextResponse.json({
      success: true,
      data: result,
    });

  } catch (error: unknown) {
    console.error("DELETE HERO ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message:  "Failed to delete hero",
      },
      { status: 500 }
    );
  }
}
}
