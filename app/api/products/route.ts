// import {
//   NextRequest,
//   NextResponse,
// } from "next/server";

// import { prisma } from "@/app/lib/db";

// import cloudinary from "@/app/lib/cloudinary";

// import { generateSlug } from "@/app/lib/slug";

// export async function POST(
//   request: NextRequest
// ) {
//   try {
//     const formData =
//       await request.formData();

//     const name =
//       formData.get("name") as string;

//     const description =
//       formData.get(
//         "description"
//       ) as string;

//     const sku =
//       formData.get("sku") as string;

//     const price =
//       formData.get("price") as string;

//     const stock =
//       formData.get("stock") as string;

//     const categoryId =
//       formData.get(
//         "categoryId"
//       ) as string;

//     const brandId =
//       formData.get(
//         "brandId"
//       ) as string;

//     const file =
//       formData.get("image") as File;

//     // Validation
//     if (
//       !name ||
//       !sku ||
//       !price ||
//       !stock ||
//       !categoryId
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Required fields missing",
//         },
//         { status: 400 }
//       );
//     }

//     // Upload Image
//     let imageUrl = "";

//     if (file) {
//       const bytes =
//         await file.arrayBuffer();

//       const buffer =
//         Buffer.from(bytes);

//       const uploadResult =
//         await new Promise<{
//           secure_url: string;
//         }>((resolve, reject) => {
//           cloudinary.uploader
//             .upload_stream(
//               {
//                 folder:
//                   "products",
//               },

//               (
//                 error,
//                 result
//               ) => {
//                 if (error)
//                   reject(error);

//                 else
//                   resolve(
//                     result as {
//                       secure_url: string;
//                     }
//                   );
//               }
//             )
//             .end(buffer);
//         });

//       imageUrl =
//         uploadResult.secure_url;
//     }

//     // Generate Slug
//     const slug =
//       generateSlug(name);

//     // Create Product
//     const product =
//       await prisma.product.create({
//         data: {
//           name,
//           slug,
//           description,
//           sku,
//           price: Number(price),
//           stock: Number(stock),
//           image: imageUrl,
//           categoryId,
//           brandId,
//         },

//         include: {
//           category: true,
//           brand: true,
//         },
//       });

//     return NextResponse.json(
//       {
//         success: true,
//         product,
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

// // export async function GET() {
// //   try {
// //     const products =
// //       await prisma.product.findMany({
// //         include: {
// //           category: true,
// //           brand: true,
// //         },

// //         orderBy: {
// //           createdAt: "desc",
// //         },
// //       });

// //     return NextResponse.json({
// //       success: true,
// //       products,
// //     });
// //   } catch (error) {
// //     console.error(error);

// //     return NextResponse.json(
// //       {
// //         error:
// //           "Internal Server Error",
// //       },
// //       { status: 500 }
// //     );
// //   }
// // }
// export async function GET(
//   request: NextRequest
// ) {
//   try {
//     const { searchParams } =
//       new URL(request.url);

//     // Query Params
//     const search =
//       searchParams.get("search") || "";

//     const category =
//       searchParams.get("category") || "";

//     const brand =
//       searchParams.get("brand") || "";

//     const minPrice =
//       Number(
//         searchParams.get("minPrice")
//       ) || 0;

//     const maxPrice =
//       Number(
//         searchParams.get("maxPrice")
//       ) || 999999999;

//     const sort =
//       searchParams.get("sort") ||
//       "latest";

//     const page =
//       Number(
//         searchParams.get("page")
//       ) || 1;

//     const limit =
//       Number(
//         searchParams.get("limit")
//       ) || 10;

//     const skip =
//       (page - 1) * limit;

//     // Sort Logic
//     let orderBy = {};

//     switch (sort) {
//       case "price_asc":
//         orderBy = {
//           price: "asc",
//         };
//         break;

//       case "price_desc":
//         orderBy = {
//           price: "desc",
//         };
//         break;

//       case "oldest":
//         orderBy = {
//           createdAt: "asc",
//         };
//         break;

//       default:
//         orderBy = {
//           createdAt: "desc",
//         };
//     }

//     // Products
//     const products =
//       await prisma.product.findMany({
//         where: {
//           AND: [
//             search
//               ? {
//                   name: {
//                     contains: search,
//                     mode:
//                       "insensitive",
//                   },
//                 }
//               : {},

//             category
//               ? {
//                   category: {
//                     slug:
//                       category,
//                   },
//                 }
//               : {},

//             brand
//               ? {
//                   brand: {
//                     slug:
//                       brand,
//                   },
//                 }
//               : {},

//             {
//               price: {
//                 gte: minPrice,
//                 lte: maxPrice,
//               },
//             },

//             {
//               isActive: true,
//             },
//           ],
//         },

//         select: {
//           id: true,
//           name: true,
//           slug: true,
//           description: true,
//           sku: true,
//           price: true,
//           stock: true,
//           image: true,

//           category: {
//             select: {
//               id: true,
//               name: true,
//               slug: true,
//             },
//           },

//           brand: {
//             select: {
//               id: true,
//               name: true,
//               slug: true,
//               logo: true,
//             },
//           },
//         },

//         orderBy,

//         skip,
//         take: limit,
//       });

//     // Total Count
//     const totalProducts =
//       await prisma.product.count({
//         where: {
//           AND: [
//             search
//               ? {
//                   name: {
//                     contains: search,
//                     mode:
//                       "insensitive",
//                   },
//                 }
//               : {},

//             category
//               ? {
//                   category: {
//                     slug:
//                       category,
//                   },
//                 }
//               : {},

//             brand
//               ? {
//                   brand: {
//                     slug:
//                       brand,
//                   },
//                 }
//               : {},

//             {
//               price: {
//                 gte: minPrice,
//                 lte: maxPrice,
//               },
//             },

//             {
//               isActive: true,
//             },
//           ],
//         },
//       });

//     return NextResponse.json({
//       success: true,

//       pagination: {
//         total:
//           totalProducts,

//         page,

//         limit,

//         totalPages:
//           Math.ceil(
//             totalProducts /
//               limit
//           ),
//       },

//       filters: {
//         search,
//         category,
//         brand,
//         minPrice,
//         maxPrice,
//         sort,
//       },

//       products,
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

import { NextRequest } from "next/server";

import {
  createProductController,
  getProductsController,
} from "@/app/lib/actions/product/product.controller";

export async function POST(
  request: NextRequest
) {
  return createProductController(
    request
  );
}

export async function GET(
  request: NextRequest
) {
  return getProductsController(
    request
  );
}