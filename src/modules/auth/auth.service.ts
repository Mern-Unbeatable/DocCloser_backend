import bcrypt from "bcryptjs";
import { env } from "../../config/env";
import { prisma } from "../../config/prisma";
import { ApiError } from "../../utils/ApiError";
import { signAdminToken } from "../../utils/jwt";

export const ensureAdmin = async () => {
  const hashedPassword = await bcrypt.hash(env.adminPassword, 12);

  await prisma.admin.upsert({
    where: { phoneNumber: env.adminPhone },
    update: {},
    create: {
      phoneNumber: env.adminPhone,
      password: hashedPassword,
    },
  });
};

type LoginInput = {
  phoneNumber: string;
  password: string;
};

export const loginAdmin = async ({ phoneNumber, password }: LoginInput) => {
  const admin = await prisma.admin.findUnique({
    where: { phoneNumber },
  });

  if (!admin) {
    throw new ApiError(401, "Invalid phone number or password");
  }

  const isPasswordValid = await bcrypt.compare(password, admin.password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid phone number or password");
  }

  const token = signAdminToken({
    id: admin.id,
    phoneNumber: admin.phoneNumber,
  });

  return {
    token,
    admin: {
      id: admin.id,
      phoneNumber: admin.phoneNumber,
    },
  };
};
