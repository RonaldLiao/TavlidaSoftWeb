import bcrypt from "bcryptjs";
import type { Request, Response, NextFunction } from "express";

export const ADMIN_USERNAME = "admin";
export const ADMIN_PASSWORD_HASH = bcrypt.hashSync("admin123", 10);

export async function validateAdminCredentials(username: string, password: string): Promise<boolean> {
  if (username !== ADMIN_USERNAME) {
    return false;
  }
  return await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (req.session?.isAdmin) {
    next();
  } else {
    res.status(401).json({ success: false, error: "Unauthorized" });
  }
}
