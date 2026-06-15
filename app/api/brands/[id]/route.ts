// import {
//   NextRequest,
//   NextResponse,
// } from "next/server";

// import { prisma } from "@/app/lib/db";

// import { generateSlug } from "@/app/lib/slug";

// interface Params {
//   params: Promise<{
//     id: string;
//   }>;
// }

// // GET SINGLE BRAND
// export async function GET(
//   request: NextRequest,
//   { params }: Params
// ) {
//   try {
//     const { id } = await params;

//     const brand =
//       await prisma.brand.findUnique({
//         where: { id },

//         include: {
//           products: true,
//         },
//       });

//     if (!brand) {
//       return NextResponse.json(
//         {
//           error:
//             "Brand not found",
//         },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       brand,
//     });
//   } catch (error) {
//     console.error(error);

//     return NextResponse.json(
//       {
//         error:
//           "Internal Server Error",
//       },
//       { status: 500 }
//     );
//   }
// }

// // UPDATE BRAND
// export async function PUT(
//   request: NextRequest,
//   { params }: Params
// ) {
//   try {
//     const { id } = await params;

//     const body =
//       await request.json();

//     const { name, logo } = body;

//     const brand =
//       await prisma.brand.findUnique({
//         where: { id },
//       });

//     if (!brand) {
//       return NextResponse.json(
//         {
//           error:
//             "Brand not found",
//         },
//         { status: 404 }
//       );
//     }

//     const slug =
//       generateSlug(name);

//     const updatedBrand =
//       await prisma.brand.update({
//         where: { id },

//         data: {
//           name,
//           slug,
//           logo,
//         },
//       });

//     return NextResponse.json({
//       success: true,
//       brand:
//         updatedBrand,
//     });
//   } catch (error) {
//     console.error(error);

//     return NextResponse.json(
//       {
//         error:
//           "Internal Server Error",
//       },
//       { status: 500 }
//     );
//   }
// }

// // DELETE BRAND
// export async function DELETE(
//   request: NextRequest,
//   { params }: Params
// ) {
//   try {
//     const { id } = await params;

//     const brand =
//       await prisma.brand.findUnique({
//         where: { id },

//         include: {
//           products: true,
//         },
//       });

//     if (!brand) {
//       return NextResponse.json(
//         {
//           error:
//             "Brand not found",
//         },
//         { status: 404 }
//       );
//     }

//     // Prevent delete if products exist
//     if (
//       brand.products.length > 0
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Cannot delete brand with products",
//         },
//         { status: 400 }
//       );
//     }

//     await prisma.brand.delete({
//       where: { id },
//     });

//     return NextResponse.json({
//       success: true,
//       message:
//         "Brand deleted successfully",
//     });
//   } catch (error) {
//     console.error(error);

//     return NextResponse.json(
//       {
//         error:
//           "Internal Server Error",
//       },
//       { status: 500 }
//     );
//   }
// }

import {
  NextRequest,
  NextResponse,
} from "next/server";

import { prisma } from "@/app/lib/db";

import cloudinary from "@/app/lib/cloudinary";

import { generateSlug } from "@/app/lib/slug";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

// GET SINGLE BRAND
export async function GET(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    const brand =
      await prisma.brand.findUnique({
        where: { id },

        include: {
          products: true,
        },
      });

    if (!brand) {
      return NextResponse.json(
        {
          error:
            "Brand not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      brand,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

// UPDATE BRAND
export async function PUT(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    const formData =
      await request.formData();

    const name =
      formData.get("name") as string;

    const file =
      formData.get("logo") as File;

    const brand =
      await prisma.brand.findUnique({
        where: { id },
      });

    if (!brand) {
      return NextResponse.json(
        {
          error:
            "Brand not found",
        },
        { status: 404 }
      );
    }

    const slug =
      generateSlug(name);

    // Old Logo
    let logoUrl =
      brand.logo;

    // Upload New Logo
    if (file && file.size > 0) {
      const bytes =
        await file.arrayBuffer();

      const buffer =
        Buffer.from(bytes);

      const uploadResult =
        await new Promise<{
          secure_url: string;
        }>((resolve, reject) => {
          cloudinary.uploader
            .upload_stream(
              {
                folder: "brands",
              },

              (
                error,
                result
              ) => {
                if (error)
                  reject(error);

                else
                  resolve(
                    result as {
                      secure_url: string;
                    }
                  );
              }
            )
            .end(buffer);
        });

      logoUrl =
        uploadResult.secure_url;
    }

    const updatedBrand =
      await prisma.brand.update({
        where: { id },

        data: {
          name,
          slug,
          logo: logoUrl,
        },
      });

    return NextResponse.json({
      success: true,
      brand:
        updatedBrand,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

// DELETE BRAND
export async function DELETE(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    const brand =
      await prisma.brand.findUnique({
        where: { id },

        include: {
          products: true,
        },
      });

    if (!brand) {
      return NextResponse.json(
        {
          error:
            "Brand not found",
        },
        { status: 404 }
      );
    }

    // Prevent delete if products exist
    if (
      brand.products.length > 0
    ) {
      return NextResponse.json(
        {
          error:
            "Cannot delete brand with products",
        },
        { status: 400 }
      );
    }

    await prisma.brand.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message:
        "Brand deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Internal Server Error",
      },
      { status: 500 }
    );
  }
}