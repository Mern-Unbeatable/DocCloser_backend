import { NextFunction, Request, Response } from "express";
import { prisma } from "../config/prisma";
import { ApiError } from "../utils/ApiError";
import { catchAsync } from "../utils/catchAsync";
import { verifyAdminToken } from "../utils/jwt";

export const requireAdmin = catchAsync(
  async (req: Request, _res: Response, next: NextFunction) => {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      throw new ApiError(401, "Admin login required");
    }

    const token = header.split(" ")[1];

    try {
      const payload = verifyAdminToken(token);
      const admin = await prisma.admin.findUnique({
        where: { id: payload.id },
        select: { id: true, phoneNumber: true },
      });

      if (!admin) {
        throw new ApiError(401, "Invalid admin token");
      }

      req.admin = admin;
      next();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      throw new ApiError(401, "Invalid or expired admin token");
    }
  }
);
