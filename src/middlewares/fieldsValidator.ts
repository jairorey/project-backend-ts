import { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";
import { User } from "../domain/users/user.model";
import { Role } from "../domain/users/role.model";
export const errorExist = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json(errors);
  }
  next();
};

export const isAdminRole = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { role } = req.body;
  if (role !== "ADMIN_ROLE") {
    return res.status(401).json({ msg: "No es administrador" });
  }
  next();
};

export const emailExist = async (email: string = "") => {
  const emailExist = await User.findOne({ email });
  if (emailExist) {
    throw new Error("correo ya está registrado");
  }
};

export const isValidRole = async (name: string) => {
  const roleExist = await Role.findOne({ name });
  console.log({ roleExist });

  if (!roleExist) {
    throw new Error("No existe Role");
  }
};
