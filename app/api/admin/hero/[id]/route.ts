// // import { NextResponse } from "next/server";
// // import { HeroService } from "@/services/hero.service";
// // import { requireAuth } from "@/lib/requireAuth";

// // // eslint-disable-next-line @typescript-eslint/no-explicit-any
// // export async function PUT(req: Request, { params }: any) {
// //   return requireAuth("ADMIN", async () => {
// //     const body = await req.json();

// //     const updated = await HeroService.updateHero(params.id, body);

// //     return NextResponse.json({
// //       success: true,
// //       data: updated,
// //     });
// //   });
// // }

// // // eslint-disable-next-line @typescript-eslint/no-explicit-any
// // export async function DELETE(_: Request, { params }: any) {
// //   return requireAuth("ADMIN", async () => {
// //     await HeroService.deleteHero(params.id);

// //     return NextResponse.json({
// //       success: true,
// //       message: "Hero deleted",
// //     });
// //   });
// // }
// import { NextRequest } from "next/server";

// import { HeroController } from "@/controllers/hero.controller";

// interface Params {
//   params: Promise<{
//     id: string;
//   }>;
// }

// export async function PUT(
//   req: NextRequest,
//   { params }: Params
// ) {

//   const { id } =
//     await params;

//   return HeroController.updateHero(
//     req,
//     id
//   );
// }

// export async function DELETE(
//   req: NextRequest,
//   { params }: Params
// ) {

//   const { id } =
//     await params;

//   return HeroController.deleteHero(id);
// }
import { NextRequest } from "next/server";

import { HeroController } from "@/controllers/hero.controller";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

export async function PUT(
  req: NextRequest,
  { params }: Params
) {
  const { id } = await params;

  return HeroController.updateHero(
    req,
    id
  );
}

export async function PATCH(
  req: NextRequest,
  { params }: Params
) {
  const { id } = await params;

  return HeroController.toggleHero(
    req,
    id
  );
}

export async function DELETE(
  req: NextRequest,
  { params }: Params
) {
  const { id } = await params;

  return HeroController.deleteHero(id);
}