"use server";

import slugify from "slugify";
import { ZodError } from "zod";

import {
  createBrandService,
  deleteBrandService,
  getBrandByIdService,
  getBrandsService,
  updateBrandService,
} from "./brand.service";

import {
  CreateBrandPayload,
  UpdateBrandPayload,
} from "./brand.types";

import {
  createBrandSchema,
  updateBrandSchema,
} from "./brand.validation";

import { BRAND_MESSAGES } from "./brand.constants";

export async function getBrands() {
  try {
    const brands =
      await getBrandsService();

    return {
      success: true,
      data: brands,
    };
  } catch {
    return {
      success: false,
      message:
        BRAND_MESSAGES.FETCH_ERROR,
    };
  }
}

export async function getBrandById(
  id: string
) {
  try {
    const brand =
      await getBrandByIdService(id);

    if (!brand) {
      return {
        success: false,
        message:
          BRAND_MESSAGES.NOT_FOUND,
      };
    }

    return {
      success: true,
      data: brand,
    };
  } catch {
    return {
      success: false,
      message:
        BRAND_MESSAGES.FETCH_ERROR,
    };
  }
}

export async function createBrand(
  payload: CreateBrandPayload
) {
  try {
    const validatedData =
      createBrandSchema.parse(
        payload
      );

    const slug = slugify(
      validatedData.name,
      {
        lower: true,
        strict: true,
      }
    );

    const brand =
      await createBrandService({
        ...validatedData,
        slug,
      });

    return {
      success: true,
      message:
        BRAND_MESSAGES.CREATED,
      data: brand,
    };
  } catch (error: unknown) {
    console.error(error);

    if (error instanceof ZodError) {
      return {
        success: false,
        message:
          error.issues[0]?.message,
      };
    }

    if (error instanceof Error) {
      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: false,
      message:
        BRAND_MESSAGES.CREATE_ERROR,
    };
  }
}

export async function updateBrand(
  id: string,
  payload: UpdateBrandPayload
) {
  try {
    const validatedData =
      updateBrandSchema.parse(
        payload
      );

    const brand =
      await updateBrandService(
        id,
        validatedData
      );

    return {
      success: true,
      message:
        BRAND_MESSAGES.UPDATED,
      data: brand,
    };
  } catch (error: unknown) {
    console.error(error);

    if (error instanceof ZodError) {
      return {
        success: false,
        message:
          error.issues[0]?.message,
      };
    }

    if (error instanceof Error) {
      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: false,
      message:
        BRAND_MESSAGES.UPDATE_ERROR,
    };
  }
}

export async function deleteBrand(
  id: string
) {
  try {
    if (!id) {
      return {
        success: false,
        message:
          "Brand ID is required",
      };
    }

    await deleteBrandService(id);

    return {
      success: true,
      message:
        BRAND_MESSAGES.DELETED,
    };
  } catch (error: unknown) {
    console.error(error);

    if (error instanceof Error) {
      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: false,
      message:
        BRAND_MESSAGES.DELETE_ERROR,
    };
  }
}