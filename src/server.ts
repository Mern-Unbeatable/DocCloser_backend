import app from "./app";
import { env } from "./config/env";
import { prisma } from "./config/prisma";
import { ensureAdmin } from "./modules/auth/auth.service";

const startServer = async () => {
  await prisma.$connect();
  await ensureAdmin();

  app.listen(env.port, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${env.port}`);
  });
};

startServer().catch(async (error) => {
  console.error("Failed to start server:", error);
  await prisma.$disconnect();
  process.exit(1);
});
