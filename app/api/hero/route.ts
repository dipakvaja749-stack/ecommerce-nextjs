// import { NextResponse } from "next/server";
// import { HeroService } from "@/services/hero.service";

// export async function GET() {
//   const heroes = await HeroService.getActiveHeroes();

//   return NextResponse.json({
//     success: true,
//     data: heroes,
//   });
// }
// import { HeroController } from "@/controllers/hero.controller";

// export async function GET() {
//   return HeroController.getHeroes();
// }
import { HeroController } from "@/controllers/hero.controller";

export async function GET() {

  return HeroController.getHeroes();
}