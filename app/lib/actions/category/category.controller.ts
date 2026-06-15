// "use server";

// import slugify from "slugify";

// import {
//   createCategoryService,
//   deleteCategoryService,
//   getCategoriesService,
//   getCategoryByIdService,
//   updateCategoryService,
// } from "./category.service";

// import {
//   CreateCategoryPayload,
//   UpdateCategoryPayload,
// } from "./category.types";

// import {
//   createCategorySchema,
//   updateCategorySchema,
// } from "./category.validation";

// import { CATEGORY_MESSAGES } from "./category.constants";

// export async function getCategories() {
//   try {
//     const categories =
//       await getCategoriesService();

//     return {
//       success: true,
//       data: categories,
//     };
//   } catch {
//     return {
//       success: false,
//       message:
//         CATEGORY_MESSAGES.FETCH_ERROR,
//     };
//   }
// }

// export async function getCategoryById(
//   id: string
// ) {
//   try {
//     const category =
//       await getCategoryByIdService(id);

//     if (!category) {
//       return {
//         success: false,
//         message:
//           CATEGORY_MESSAGES.NOT_FOUND,
//       };
//     }

//     return {
//       success: true,
//       data: category,
//     };
//   } catch {
//     return {
//       success: false,
//       message:
//         CATEGORY_MESSAGES.FETCH_ERROR,
//     };
//   }
// }

// export async function createCategory(
//   payload: CreateCategoryPayload
// ) {
//   try {
//     const validatedData =
//       createCategorySchema.parse(
//         payload
//       );

//     const slug = slugify(
//       validatedData.name,
//       {
//         lower: true,
//         strict: true,
//       }
//     );

//     const category =
//       await createCategoryService({
//         ...validatedData,
//         slug,
//       });

//     return {
//       success: true,
//       message:
//         CATEGORY_MESSAGES.CREATED,
//       data: category,
//     };
//   } catch (error) {
//     console.error(error);

//     return {
//       success: false,
//       message:
//         CATEGORY_MESSAGES.CREATE_ERROR,
//     };
//   }
// }

// export async function updateCategory(
//   id: string,
//   payload: UpdateCategoryPayload
// ) {
//   try {
//     const validatedData =
//       updateCategorySchema.parse(
//         payload
//       );

//     const category =
//       await updateCategoryService(
//         id,
//         validatedData
//       );

//     return {
//       success: true,
//       message:
//         CATEGORY_MESSAGES.UPDATED,
//       data: category,
//     };
//   } catch (error) {
//     console.error(error);

//     return {
//       success: false,
//       message:
//         CATEGORY_MESSAGES.UPDATE_ERROR,
//     };
//   }
// }

// export async function deleteCategory(
//   id: string
// ) {
//   try {
//     await deleteCategoryService(id);

//     return {
//       success: true,
//       message:
//         CATEGORY_MESSAGES.DELETED,
//     };
//   } catch (error) {
//     console.error(error);

//     return {
//       success: false,
//       message:
//         CATEGORY_MESSAGES.DELETE_ERROR,
//     };
//   }
// }
"use server";

import slugify from "slugify";
import  Prisma  from "@prisma/client";
import { ZodError } from "zod";

import {
  createCategoryService,
  deleteCategoryService,
  getCategoriesService,
  getCategoryByIdService,
  updateCategoryService,
} from "./category.service";

import {
  CreateCategoryPayload,
  UpdateCategoryPayload,
} from "./category.types";

import {
  createCategorySchema,
  updateCategorySchema,
} from "./category.validation";

import { CATEGORY_MESSAGES } from "./category.constants";

// ======================
// GET ALL CATEGORIES
// ======================

export async function getCategories() {
  try {
    const categories =
      await getCategoriesService();

    return {
      success: true,
      data: categories,
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message:
        CATEGORY_MESSAGES.FETCH_ERROR,
    };
  }
}

// ======================
// GET CATEGORY BY ID
// ======================

export async function getCategoryById(
  id: string
) {
  try {
    const category =
      await getCategoryByIdService(id);

    if (!category) {
      return {
        success: false,
        message:
          CATEGORY_MESSAGES.NOT_FOUND,
      };
    }

    return {
      success: true,
      data: category,
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message:
        CATEGORY_MESSAGES.FETCH_ERROR,
    };
  }
}

// ======================
// CREATE CATEGORY
// ======================

export async function createCategory(
  payload: CreateCategoryPayload
) {
  try {
    const validatedData =
      createCategorySchema.parse(
        payload
      );

    const slug = slugify(
      validatedData.name,
      {
        lower: true,
        strict: true,
      }
    );

    const category =
      await createCategoryService({
        ...validatedData,
        slug,
      });

    return {
      success: true,
      message:
        CATEGORY_MESSAGES.CREATED,
      data: category,
    };
  } catch (error: unknown) {
    console.error(error);

    // ZOD VALIDATION
    if (error instanceof ZodError) {
      return {
        success: false,
        message:
          error.issues[0]?.message,
      };
    }

    // DUPLICATE CATEGORY
    if (
      error instanceof
        Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        message:
          "Category already exists",
      };
    }

    // NORMAL ERROR
    if (error instanceof Error) {
      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: false,
      message:
        CATEGORY_MESSAGES.CREATE_ERROR,
    };
  }
}

// ======================
// UPDATE CATEGORY
// ======================

export async function updateCategory(
  id: string,
  payload: UpdateCategoryPayload
) {
  try {
    const validatedData =
      updateCategorySchema.parse(
        payload
      );

    const category =
      await updateCategoryService(
        id,
        validatedData
      );

    return {
      success: true,
      message:
        CATEGORY_MESSAGES.UPDATED,
      data: category,
    };
  } catch (error: unknown) {
    console.error(error);

    // ZOD VALIDATION
    if (error instanceof ZodError) {
      return {
        success: false,
        message:
          error.issues[0]?.message,
      };
    }

    // DUPLICATE CATEGORY
    if (
      error instanceof
        Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        message:
          "Category already exists",
      };
    }

    // NORMAL ERROR
    if (error instanceof Error) {
      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: false,
      message:
        CATEGORY_MESSAGES.UPDATE_ERROR,
    };
  }
}

// ======================
// DELETE CATEGORY
// ======================

export async function deleteCategory(
  id: string
) {
  try {
    // ID validation
    if (!id) {
      return {
        success: false,
        message: "Category ID is required",
      };
    }

    await deleteCategoryService(id);

    return {
      success: true,
      message:
        CATEGORY_MESSAGES.DELETED,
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
        CATEGORY_MESSAGES.DELETE_ERROR,
    };
  }
}