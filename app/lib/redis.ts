// import { createClient } from "redis";

// const redisClient = createClient({
//   url: "redis://localhost:6379",
// });

// redisClient.on("error", (err) => {
//   console.error("Redis Client Error:", err);
// });

// let connected = false;

// export async function connectRedis() {
//   if (!connected) {
//     await redisClient.connect();
//     connected = true;
//     console.log("✅ Redis Connected");
//   }

//   return redisClient;
// }

// export default redisClient;
import { createClient } from "redis";

const redis = createClient({
  url: process.env.REDIS_URL,
});

redis.on("error", (err) => {
  console.error("Redis Error:", err);
});

let isConnected = false;

export async function getRedisClient() {
  if (!isConnected) {
    await redis.connect();
    isConnected = true;

    console.log("✅ Redis Connected");
  }

  return redis;
}