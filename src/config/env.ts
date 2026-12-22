import dotenv from "dotenv";

dotenv.config();

const required = ["DATABASE_URL", "JWT_SECRET", "ADMIN_PHONE", "ADMIN_PASSWORD"] as const;

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 3000),
  databaseUrl: process.env.DATABASE_URL as string,
  jwtSecret: process.env.JWT_SECRET as string,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "60d",
  adminPhone: process.env.ADMIN_PHONE as string,
  adminPassword: process.env.ADMIN_PASSWORD as string,
  corsOrigins: (
    process.env.CORS_ORIGIN ??
    [
      "https://doccloser.maktechgroup.tech",
      "http://localhost:5173",
      "http://localhost:4321",
      "http://localhost:5174",
      "http://127.0.0.1:5173",
      "http://127.0.0.1:4321",
      "http://127.0.0.1:5174",
    ].join(",")
  )
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean),
};
