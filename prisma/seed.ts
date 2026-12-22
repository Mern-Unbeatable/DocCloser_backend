import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  const phoneNumber = process.env.ADMIN_PHONE;
  const password = process.env.ADMIN_PASSWORD;

  if (!phoneNumber || !password) {
    throw new Error("ADMIN_PHONE and ADMIN_PASSWORD must be set in .env");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const admin = await prisma.admin.upsert({
    where: { phoneNumber },
    update: { password: hashedPassword },
    create: {
      phoneNumber,
      password: hashedPassword,
    },
  });

  console.log(`Admin ready: ${admin.phoneNumber}`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
