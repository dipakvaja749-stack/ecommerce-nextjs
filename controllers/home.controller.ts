import { NextResponse } from "next/server";

import { homeService } from "@/services/home.service";

export class HomeController {
  async getHomepageData() {
    const data =
      await homeService.getHomepageData();

    return NextResponse.json({
      success: true,
      data,
    });
  }
}

export const homeController =
  new HomeController();