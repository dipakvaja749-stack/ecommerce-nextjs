// "use server";

// import slugify from "slugify";

// import {
//   createProductService,
//   deleteProductService,
//   getProductByIdService,
//   getProductsService,
//   updateProductService,
// } from "./product.service";

// import {
//   CreateProductPayload,
//   UpdateProductPayload,
// } from "./product.types";

// import {
//   createProductSchema,
//   updateProductSchema,
// } from "./product.validation";

// import { PRODUCT_MESSAGES } from "./product.constants";

// export async function getProducts() {
//   try {
//     const products =
//       await getProductsService();

//     return {
//       success: true,
//       data: products,
//     };
//   } catch {
//     return {
//       success: false,
//       message:
//         PRODUCT_MESSAGES.FETCH_ERROR,
//     };
//   }
// }

// export async function getProductById(
//   id: string
// ) {
//   try {
//     const product =
//       await getProductByIdService(id);

//     if (!product) {
//       return {
//         success: false,
//         message:
//           PRODUCT_MESSAGES.NOT_FOUND,
//       };
//     }

//     return {
//       success: true,
//       data: product,
//     };
//   } catch {
//     return {
//       success: false,
//       message:
//         PRODUCT_MESSAGES.FETCH_ERROR,
//     };
//   }
// }

// export async function createProduct(
//   payload: CreateProductPayload
// ) {
//   try {
//     // Validation
//     const validatedData =
//       createProductSchema.parse(
//         payload
//       );

//     // Slug Generate
//     const slug = slugify(
//       validatedData.name,
//       {
//         lower: true,
//         strict: true,
//       }
//     );

//     const product =
//       await createProductService({
//         ...validatedData,
//         slug,
//       });

//     return {
//       success: true,
//       message:
//         PRODUCT_MESSAGES.CREATED,
//       data: product,
//     };
//   } catch (error) {
//     console.error(error);

//     return {
//       success: false,
//       message:
//         PRODUCT_MESSAGES.CREATE_ERROR,
//     };
//   }
// }

// export async function updateProduct(
//   id: string,
//   payload: UpdateProductPayload
// ) {
//   try {
//     const validatedData =
//       updateProductSchema.parse(
//         payload
//       );

//     const product =
//       await updateProductService(
//         id,
//         validatedData
//       );

//     return {
//       success: true,
//       message:
//         PRODUCT_MESSAGES.UPDATED,
//       data: product,
//     };
//   } catch (error) {
//     console.error(error);

//     return {
//       success: false,
//       message:
//         PRODUCT_MESSAGES.UPDATE_ERROR,
//     };
//   }
// }

// export async function deleteProduct(
//   id: string
// ) {
//   try {
//     await deleteProductService(id);

//     return {
//       success: true,
//       message:
//         PRODUCT_MESSAGES.DELETED,
//     };
//   } catch (error) {
//     console.error(error);

//     return {
//       success: false,
//       message:
//         PRODUCT_MESSAGES.DELETE_ERROR,
//     };
//   }
// }


"use server";

import { NextRequest, NextResponse } from "next/server";
import cloudinary from "@/app/lib/cloudinary";
import  prisma  from "@/lib/prisma";
import { createProductService, getProductsService } from "./product.service";

export async function createProductController(
  request: NextRequest
) {
  try {
    const formData = await request.formData();

    const name = formData.get("name") as string;
    const description =
      (formData.get("description") as string) || "";

    const sku =
      (formData.get("sku") as string)?.trim();

    const price = Number(
      formData.get("price")
    );

    const stock = Number(
      formData.get("stock")
    );

    const categoryId =
      formData.get("categoryId") as string;

  const brandId =
  (formData.get("brandId") as string) || null;

const featured =
  formData.get("featured") === "true";

const flashSale =
  formData.get("flashSale") === "true";

const salePrice =
  formData.get("salePrice")
    ? Number(formData.get("salePrice"))
    : null;

const flashSaleEnd =
  formData.get("flashSaleEnd")
    ? new Date(
        formData.get("flashSaleEnd") as string
      )
    : null;
    // Validation

    if (!name)
      return NextResponse.json(
        {
          success: false,
          message: "Name is required",
        },
        { status: 400 }
      );

    if (!sku)
      return NextResponse.json(
        {
          success: false,
          message: "SKU is required",
        },
        { status: 400 }
      );

    if (!categoryId)
      return NextResponse.json(
        {
          success: false,
          message: "Category is required",
        },
        { status: 400 }
      );

    // Category exists?

    const category =
      await prisma.category.findUnique({
        where: {
          id: categoryId,
        },
      });

    if (!category)
      return NextResponse.json(
        {
          success: false,
          message: "Invalid category",
        },
        { status: 400 }
      );

    // SKU exists?

    const existingSku =
      await prisma.product.findUnique({
        where: {
          sku,
        },
      });

    if (existingSku)
      return NextResponse.json(
        {
          success: false,
          message:
            "SKU already exists",
        },
        { status: 400 }
      );

    // Upload image

    let imageUrl = "";

    const file =
      formData.get("image");

    if (
      file &&
      file instanceof File
    ) {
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
                  "products",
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

    // const product =
    //   await createProductService({
    //     name,
    //     description,
    //     sku,
    //     price,
    //     stock,
    //     image: imageUrl,
    //     categoryId,
    //     brandId,
    //   });
    const product =
  await createProductService({
    name,
    description,
    sku,
    price,
    stock,
    image: imageUrl,
    categoryId,
    brandId,

    featured,

    flashSale,
    salePrice,
    flashSaleEnd,
  });

    return NextResponse.json(
      {
        success: true,
        product,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

export async function getProductsController(request: NextRequest) {
  try {
    const products =
      await getProductsService();

    return NextResponse.json({
      success: true,
      products,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Internal Server Error",
      },
      { status: 500 }
    );
  }
}
import { updateProductService } from "./product.service";

export async function updateProductController(
  request: NextRequest,
  id: string
) {
  try {
    const formData = await request.formData();

    const name = formData.get("name") as string;
    const description =
      (formData.get("description") as string) || "";

    const sku =
      (formData.get("sku") as string)?.trim();

    const price = Number(
      formData.get("price")
    );

    const stock = Number(
      formData.get("stock")
    );

    const categoryId =
      formData.get("categoryId") as string;

    const brandId =
      (formData.get("brandId") as string) ||
      null;

    const featured =
      formData.get("featured") === "true";

    const flashSale =
      formData.get("flashSale") === "true";

    const salePrice =
      formData.get("salePrice")
        ? Number(
            formData.get("salePrice")
          )
        : null;

    const flashSaleEnd =
      formData.get("flashSaleEnd")
        ? new Date(
            formData.get(
              "flashSaleEnd"
            ) as string
          )
        : null;

    const product =
      await updateProductService(id, {
        name,
        description,
        sku,
        price,
        stock,
        categoryId,
        brandId,

        featured,
        flashSale,
        salePrice,
        flashSaleEnd,
      });

    return NextResponse.json({
      success: true,
      product,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to update product",
      },
      {
        status: 500,
      }
    );
  }
}