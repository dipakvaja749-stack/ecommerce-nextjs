// import { NextResponse } from "next/server";
// import { HeroService } from "@/services/hero.service";
// import { heroSchema } from "@/validations/hero.validation";
// import { requireAuth } from "@/lib/requireAuth"

// // export async function POST(req: Request) {
// //   return requireAuth("ADMIN", async () => {
// //     const body = await req.json();

// //     const parsed = heroSchema.parse(body);

// //     const hero = await HeroService.createHero({
// //       ...parsed,
// //       startDate: parsed.startDate ? new Date(parsed.startDate) : null,
// //       endDate: parsed.endDate ? new Date(parsed.endDate) : null,
// //     });

// //     return NextResponse.json({
// //       success: true,
// //       data: hero,
// //     });
// //   });
// // }
// export async function POST(req: Request) {

//   const body = await req.json();

//   const parsed = heroSchema.parse(body);

//   const hero = await HeroService.createHero({
//     ...parsed,
//     startDate: parsed.startDate
//       ? new Date(parsed.startDate)
//       : null,

//     endDate: parsed.endDate
//       ? new Date(parsed.endDate)
//       : null,
//   });

//   return NextResponse.json({
//     success: true,
//     data: hero,
//   });
// }
// export async function GET() {
//   return requireAuth("ADMIN", async () => {
//     const heroes = await HeroService.getAdminHeroes();

//     return NextResponse.json({
//       success: true,
//       data: heroes,
//     });
//   });
// }
// import { NextRequest } from "next/server";

// import { HeroController } from "@/controllers/hero.controller";

// export async function GET() {
//   return HeroController.getAdminHeroes();
// }

// export async function POST(
//   req: NextRequest
// ) {
//   return HeroController.createHero(req);
// }
// import { NextRequest } from "next/server";

// import { HeroController } from "@/controllers/hero.controller";

// export async function GET() {
//   return HeroController.getAdminHeroes();
// }

// export async function POST(
//   req: NextRequest
// ) {
//   return HeroController.createHero(req);
// }
 import { NextRequest } from "next/server";
import { HeroController } from "@/controllers/hero.controller";

export async function GET() {

  return HeroController.getAdminHeroes();
}

export async function POST(req: NextRequest) {

  return HeroController.createHero(req);
}