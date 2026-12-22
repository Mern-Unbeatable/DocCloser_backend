import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../config/env";

export type AdminTokenPayload = {
  id: string;
  phoneNumber: string;
};

export const signAdminToken = (payload: AdminTokenPayload) => {
  const options: SignOptions = {
    expiresIn: env.jwtExpiresIn as SignOptions["expiresIn"],
  };

  return jwt.sign(payload, env.jwtSecret, options);
};

export const verifyAdminToken = (token: string) => {
  return jwt.verify(token, env.jwtSecret) as AdminTokenPayload;
};
