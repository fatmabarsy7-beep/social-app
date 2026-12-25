import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../lib/error/error.js";
export interface AuthRequest extends Request { user?: { userId: string }; }
export function authMiddleware(req: AuthRequest, _res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) throw new AppError("Access token is required", 401);
    const secret = process.env.JWT_ACCESS_SECRET;
    if (!secret) throw new AppError("JWT_ACCESS_SECRET is missing", 500);
    const payload = jwt.verify(header.slice(7), secret) as { userId?: string };
    if (!payload.userId) throw new AppError("Invalid access token payload", 401);
    req.user = { userId: payload.userId };
    next();
  } catch (error) {
    next(error instanceof AppError ? error : new AppError("Invalid or expired access token", 401));
  }
}
