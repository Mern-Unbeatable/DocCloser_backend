import { Request, Response } from "express";
import { ApiError } from "../../utils/ApiError";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { createLead, deleteLead, listLeads } from "./lead.service";

export const submitLead = catchAsync(async (req: Request, res: Response) => {
  const lead = await createLead(req.body);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Demo request submitted successfully",
    data: lead,
  });
});

export const getLeads = catchAsync(async (req: Request, res: Response) => {
  const result = await listLeads({
    page: req.query.page ? Number(req.query.page) : undefined,
    limit: req.query.limit ? Number(req.query.limit) : undefined,
    search: typeof req.query.search === "string" ? req.query.search : undefined,
  });

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Lead list fetched successfully",
    meta: result.meta,
    data: result.leads,
  });
});

export const removeLead = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;

  if (typeof id !== "string") {
    throw new ApiError(400, "Lead id must be valid");
  }

  const lead = await deleteLead(id);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Lead deleted successfully",
    data: lead,
  });
});
