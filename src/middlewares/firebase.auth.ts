import { Request, Response, NextFunction } from "express";
import { auth } from "../db/firebase/config";

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const decodedToken = await auth.verifyIdToken(token);
    (req as any).user = decodedToken; // Añade el usuario al request
    next();
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(403).json({ error: error.message });
    }
  }
}
