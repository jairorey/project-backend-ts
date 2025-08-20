import { Request, Response } from "express";
import bcrypthjs from "bcryptjs";
import { db } from "../../db/firebase/config";

import User from "./user.model";

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find();

    res.json({
      msg: "getUsers",
      users,
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json({ error: error.message });
    }
  }
};

export const getUser = (req: Request, res: Response) => {
  const { id } = req.params;

  res.json({
    msg: `getUser con id ${id}`,
  });
};

export const postUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;

    const newUser = new User({ name, email, password, role });

    const salt = bcrypthjs.genSaltSync();
    newUser.password = bcrypthjs.hashSync(password, salt);

    await newUser.save();

    res.json({
      msg: `postUser`,
      user: newUser,
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json({ error: error.message });
    }
  }
};

export const putUser = (req: Request, res: Response) => {
  const { id } = req.params;
  const { body } = req;

  res.json({
    msg: `putUser`,
    body,
  });
};

export const deleteUser = (req: Request, res: Response) => {
  const { id } = req.params;

  res.json({
    msg: `deleteUser`,
    id,
  });
};
