import { JwtPayload } from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      admin?: JwtPayload & {
        id: string;
        phoneNumber: string;
      };
    }
  }
}

export {};
