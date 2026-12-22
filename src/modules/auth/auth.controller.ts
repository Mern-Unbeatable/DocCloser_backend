import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { loginAdmin } from "./auth.service";

export const login = catchAsync(async (req: Request, res: Response) => {
  const result = await loginAdmin(req.body);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Admin logged in successfully",
    data: result,
  });
});
