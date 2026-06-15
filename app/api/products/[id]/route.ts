import {
  NextRequest,
  NextResponse,
} from "next/server";

import { prisma } from "@/app/lib/db";

import { generateSlug } from "@/app/lib/slug";
import cloudinary from "@/app/lib/cloudinary";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    const product =
      await prisma.product.findUnique({
        where: {
          id,
        },

        include: {
          category: true,
          brand: true,
        },
      });

    if (!product) {
      return NextResponse.json(
        {
          error:
            "Product not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      product,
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

    const description =
      formData.get(
        "description"
      ) as string;

    const sku =
      formData.get("sku") as string;

    const price =
      formData.get("price") as string;

    const stock =
      formData.get("stock") as string;

    const categoryId =
      formData.get(
        "categoryId"
      ) as string;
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

    const brandId =
      formData.get(
        "brandId"
      ) as string;

    const isActive =
      formData.get(
        "isActive"
      ) === "true";

    const file =
      formData.get("image") as File;

    const existingProduct =
      await prisma.product.findUnique({
        where: { id },
      });

    if (!existingProduct) {
      return NextResponse.json(
        {
          error:
            "Product not found",
        },
        { status: 404 }
      );
    }

    // Slug
    const slug =
      generateSlug(name);

    // Existing Image
    let imageUrl =
      existingProduct.image;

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
                folder: "products",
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

    // Update Product
    const updatedProduct =
      await prisma.product.update({
        where: {
          id,
        },

        // data: {
        //   name,
        //   slug,
        //   description,
        //   sku,
        //   price: Number(price),
        //   stock: Number(stock),
        //   image: imageUrl,
        //   categoryId,
        //   brandId,
        //   isActive,
        // },
        data: {
  name,
  slug,
  description,
  sku,
  price: Number(price),
  stock: Number(stock),
  image: imageUrl,

  categoryId,
  brandId: brandId || null,

  isActive,

  featured,

  flashSale,

  salePrice,

  flashSaleEnd,
},

        include: {
          category: true,
          brand: true,
        },
      });

    return NextResponse.json({
      success: true,
      product:
        updatedProduct,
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

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {

    const { id } = await params;

    // ✅ Delete wishlist items first
    await prisma.wishlistItem.deleteMany({
      where: {
        productId: id,
      },
    });

    // ✅ Delete cart items
    await prisma.cartItem.deleteMany({
      where: {
        productId: id,
      },
    });

    // ✅ Delete order items
    await prisma.orderItem.deleteMany({
      where: {
        productId: id,
      },
    });

    // ✅ Delete reviews
    await prisma.review.deleteMany({
      where: {
        productId: id,
      },
    });

    // ✅ Delete inventory logs
    await prisma.inventoryLog.deleteMany({
      where: {
        productId: id,
      },
    });

    // ✅ Finally delete product
    await prisma.product.delete({
      where: {
        id,
      },
    });

    return Response.json({
      success: true,
      message: "Product deleted successfully",
    });

  } catch (error) {

    console.log(error);

    return Response.json(
      {
        success: false,
        message: "Failed to delete product",
      },
      {
        status: 500,
      }
    );
  }
}
