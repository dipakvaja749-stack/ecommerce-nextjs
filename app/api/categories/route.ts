// import { NextRequest, NextResponse } from "next/server";

// import { prisma } from "@/app/lib/db";

// import { generateSlug } from "@/app/lib/slug";

// export async function POST(
//   request: NextRequest
// ) {
//   try {
//     const body =
//       await request.json();

//     const { name, image } = body;

//     if (!name) {
//       return NextResponse.json(
//         {
//           error:
//             "Category name required",
//         },
//         { status: 400 }
//       );
//     }

//     const slug =
//       generateSlug(name);

//     const existingCategory =
//       await prisma.category.findUnique({
//         where: { slug },
//       });

//     if (existingCategory) {
//       return NextResponse.json(
//         {
//           error:
//             "Category already exists",
//         },
//         { status: 409 }
//       );
//     }

//     const category =
//       await prisma.category.create({
//         data: {
//           name,
//           slug,
//           image,
//         },
//       });

//     return NextResponse.json(
//       {
//         success: true,
//         category,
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
//     const categories =
//       await prisma.category.findMany({
//         orderBy: {
//           createdAt: "desc",
//         },
//       });

//     return NextResponse.json({
//       success: true,
//       categories,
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

export async function POST(
  request: NextRequest
) {
  try {
    const formData =
      await request.formData();

    const name =
      formData.get("name") as string;

    const file =
      formData.get("image") as File;

    // Validation
    if (!name) {
      return NextResponse.json(
        {
          error:
            "Category name required",
        },
        { status: 400 }
      );
    }

    // Generate Slug
    const slug =
      generateSlug(name);

    // Check Existing
    const existingCategory =
      await prisma.category.findUnique({
        where: {
          slug,
        },
      });

    if (existingCategory) {
      return NextResponse.json(
        {
          error:
            "Category already exists",
        },
        { status: 409 }
      );
    }

    // Upload Image
    let imageUrl = "";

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
                folder:
                  "categories",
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

      imageUrl =
        uploadResult.secure_url;
    }

    // Create Category
    const category =
      await prisma.category.create({
        data: {
          name,
          slug,
          image: imageUrl,
        },
      });

    return NextResponse.json(
      {
        success: true,
        category,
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
    const categories =
      await prisma.category.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json({
      success: true,
      categories,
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