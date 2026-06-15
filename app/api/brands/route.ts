// import { NextRequest, NextResponse } from "next/server";

// import { prisma } from "@/app/lib/db";

// import { generateSlug } from "@/app/lib/slug";

// export async function POST(
//   request: NextRequest
// ) {
//   try {
//     const body =
//       await request.json();

//     const { name, logo } = body;

//     if (!name) {
//       return NextResponse.json(
//         {
//           error:
//             "Brand name required",
//         },
//         { status: 400 }
//       );
//     }

//     const slug =
//       generateSlug(name);

//     const existingBrand =
//       await prisma.brand.findUnique({
//         where: { slug },
//       });

//     if (existingBrand) {
//       return NextResponse.json(
//         {
//           error:
//             "Brand already exists",
//         },
//         { status: 409 }
//       );
//     }

//     const brand =
//       await prisma.brand.create({
//         data: {
//           name,
//           slug,
//           logo,
//         },
//       });

//     return NextResponse.json(
//       {
//         success: true,
//         brand,
//       },
//       { status: 201 }
//     );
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

// export async function GET() {
//   try {
//     const brands =
//       await prisma.brand.findMany({
//         orderBy: {
//           createdAt: "desc",
//         },
//       });

//     return NextResponse.json({
//       success: true,
//       brands,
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

import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/app/lib/db";

import cloudinary from "@/app/lib/cloudinary";

import { generateSlug } from "@/app/lib/slug";

export async function POST(
  request: NextRequest
) {
  try {
    const formData =
      await request.formData();

    const name =
      formData.get("name") as string;

    const file =
      formData.get("logo") as File;

    // Validation
    if (!name) {
      return NextResponse.json(
        {
          error:
            "Brand name required",
        },
        { status: 400 }
      );
    }

    // Generate Slug
    const slug =
      generateSlug(name);

    // Existing Brand
    const existingBrand =
      await prisma.brand.findUnique({
        where: {
          slug,
        },
      });

    if (existingBrand) {
      return NextResponse.json(
        {
          error:
            "Brand already exists",
        },
        { status: 409 }
      );
    }

    // Upload Logo
    let logoUrl = "";

    if (file) {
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

    // Create Brand
    const brand =
      await prisma.brand.create({
        data: {
          name,
          slug,
          logo: logoUrl,
        },
      });

    return NextResponse.json(
      {
        success: true,
        brand,
      },
      { status: 201 }
    );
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

export async function GET() {
  try {
    const brands =
      await prisma.brand.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json({
      success: true,
      brands,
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