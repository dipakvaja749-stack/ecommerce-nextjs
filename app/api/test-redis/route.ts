import { getRedisClient } from "@/app/lib/redis";
import { NextResponse } from "next/server";



export async function GET() {
  const redis = await getRedisClient();

  await redis.set(
    "test",
    "Hello Redis"
  );

  const value =
    await redis.get("test");

  return NextResponse.json({
    success: true,
    value,
  });
}