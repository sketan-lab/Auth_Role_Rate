import type { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma.ts";

// Extend Express Request to include user
interface AuthRequest extends Request {
  user?: {
    userId: number;
  };
}

export const requireAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const user = await prisma.user.findUnique({
      where: { Id: req.user.userId },
    });

    if (!user || user.Role !== "admin") {
      return res.status(403).json({ error: "Access denied" });
    }

    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
