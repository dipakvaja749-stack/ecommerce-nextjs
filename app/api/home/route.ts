import { homeController } from "@/controllers/home.controller";

export async function GET() {
  return homeController.getHomepageData();
}