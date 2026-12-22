import { Prisma } from "@prisma/client";
import { prisma } from "../../config/prisma";
import { ApiError } from "../../utils/ApiError";

type CreateLeadInput = {
  name: string;
  phoneNumber: string;
  email: string;
};

type ListLeadsQuery = {
  page?: number;
  limit?: number;
  search?: string;
};

export const createLead = async (payload: CreateLeadInput) => {
  const email = payload.email.toLowerCase();

  const existingLead = await prisma.lead.findFirst({
    where: {
      OR: [{ phoneNumber: payload.phoneNumber }, { email }],
    },
    select: { phoneNumber: true, email: true },
  });

  if (existingLead) {
    if (existingLead.phoneNumber === payload.phoneNumber) {
      throw new ApiError(409, "This phone number has already requested a demo");
    }

    throw new ApiError(409, "This email has already requested a demo");
  }

  try {
    return await prisma.lead.create({
      data: {
        name: payload.name,
        phoneNumber: payload.phoneNumber,
        email,
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new ApiError(409, "This phone number or email has already requested a demo");
    }

    throw error;
  }
};

export const listLeads = async (query: ListLeadsQuery) => {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const skip = (page - 1) * limit;
  const search = query.search?.trim();

  const where = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" as const } },
          { phoneNumber: { contains: search } },
          { email: { contains: search, mode: "insensitive" as const } },
        ],
      }
    : {};

  const [leads, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.lead.count({ where }),
  ]);

  return {
    leads,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
};

export const deleteLead = async (id: string) => {
  const lead = await prisma.lead.findUnique({
    where: { id },
  });

  if (!lead) {
    throw new ApiError(404, "Lead not found");
  }

  await prisma.lead.delete({
    where: { id },
  });

  return lead;
};
