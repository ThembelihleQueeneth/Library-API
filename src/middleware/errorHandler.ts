import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  if (err instanceof ApiError) {
    const payload: any = { message: err.message };
    if (err.details) payload.details = err.details;
    return res.status(err.status).json(payload);
  }

  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Internal Server Error" });
}
