import { Request, Response } from "express";
import bcryptjs from "bcryptjs";
import User from "../users/user.model";
import { generarJWT } from "../../helpers/generarJWT";

export const getAuth = (req: Request, res: Response) => {
  res.json({
    msg: "ok",
  });
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const usuario = await User.findOne({ email });
    if (usuario) {
      const validatePassword = bcryptjs.compareSync(password, usuario.password);
      if (!validatePassword) {
        return res.status(400).json({
          msg: "Password incorrecto",
        });
      }
      const token = await generarJWT(usuario.id);
      res.json({
        usuario,
        token,
      });
    }
    throw new Error("Credenciales incorrectas");
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({
        msg: "Error",
        error: error.message,
      });
    }
  }
};
