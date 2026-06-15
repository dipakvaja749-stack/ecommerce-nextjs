"use server";

import cloudinary from "./cloudinary";

export async function uploadImage(
  file: File
) {
  try {
    const bytes =
      await file.arrayBuffer();

    const buffer = Buffer.from(
      bytes
    );

    const base64 =
      `data:${file.type};base64,${buffer.toString(
        "base64"
      )}`;

    const response =
      await cloudinary.uploader.upload(
        base64,
        {
          folder:
            "ecommerce",
        }
      );

    return {
      success: true,
      url: response.secure_url,
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message:
        "Image upload failed",
    };
  }
}