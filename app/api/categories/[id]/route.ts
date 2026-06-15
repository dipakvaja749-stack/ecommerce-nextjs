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

// // GET SINGLE CATEGORY
// export async function GET(
//   request: NextRequest,
//   { params }: Params
// ) {
//   try {
//     const { id } = await params;

//     const category =
//       await prisma.category.findUnique({
//         where: { id },

//         include: {
//           products: true,
//         },
//       });

//     if (!category) {
//       return NextResponse.json(
//         {
//           error:
//             "Category not found",
//         },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       category,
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

// // UPDATE CATEGORY
// export async function PUT(
//   request: NextRequest,
//   { params }: Params
// ) {
//   try {
//     const { id } = await params;

//     const body =
//       await request.json();

//     const { name, image } = body;

//     const category =
//       await prisma.category.findUnique({
//         where: { id },
//       });

//     if (!category) {
//       return NextResponse.json(
//         {
//           error:
//             "Category not found",
//         },
//         { status: 404 }
//       );
//     }

//     const slug =
//       generateSlug(name);

//     const updatedCategory =
//       await prisma.category.update({
//         where: { id },

//         data: {
//           name,
//           slug,
//           image,
//         },
//       });

//     return NextResponse.json({
//       success: true,
//       category:
//         updatedCategory,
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

// // DELETE CATEGORY
// export async function DELETE(
//   request: NextRequest,
//   { params }: Params
// ) {
//   try {
//     const { id } = await params;

//     const category =
//       await prisma.category.findUnique({
//         where: { id },

//         include: {
//           products: true,
//         },
//       });

//     if (!category) {
//       return NextResponse.json(
//         {
//           error:
//             "Category not found",
//         },
//         { status: 404 }
//       );
//     }

//     // Prevent delete if products exist
//     if (
//       category.products.length > 0
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Cannot delete category with products",
//         },
//         { status: 400 }
//       );
//     }

//     await prisma.category.delete({
//       where: { id },
//     });

//     return NextResponse.json({
//       success: true,
//       message:
//         "Category deleted successfully",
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

// GET SINGLE CATEGORY
export async function GET(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    const category =
      await prisma.category.findUnique({
        where: { id },

        include: {
          products: true,
        },
      });

    if (!category) {
      return NextResponse.json(
        {
          error:
            "Category not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      category,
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

// UPDATE CATEGORY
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
      formData.get("image") as File;

    const category =
      await prisma.category.findUnique({
        where: { id },
      });

    if (!category) {
      return NextResponse.json(
        {
          error:
            "Category not found",
        },
        { status: 404 }
      );
    }

    const slug =
      generateSlug(name);

    // Old Image
    let imageUrl =
      category.image;

    // Upload New Image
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

    const updatedCategory =
      await prisma.category.update({
        where: { id },

        data: {
          name,
          slug,
          image: imageUrl,
        },
      });

    return NextResponse.json({
      success: true,
      category:
        updatedCategory,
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

// DELETE CATEGORY
export async function DELETE(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    const category =
      await prisma.category.findUnique({
        where: { id },

        include: {
          products: true,
        },
      });

    if (!category) {
      return NextResponse.json(
        {
          error:
            "Category not found",
        },
        { status: 404 }
      );
    }

    // Prevent delete if products exist
    if (
      category.products.length > 0
    ) {
      return NextResponse.json(
        {
          error:
            "Cannot delete category with products",
        },
        { status: 400 }
      );
    }

    await prisma.category.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message:
        "Category deleted successfully",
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