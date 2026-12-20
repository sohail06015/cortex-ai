import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

const redis = new Redis(process.env.REDIS_URL);

redis.on("connect", () => console.log("Redis Connected"));
redis.on("ready", () => console.log("Redis Ready"));
redis.on("error", (err) => console.error("Redis Error:", err.message));

export default redis;
