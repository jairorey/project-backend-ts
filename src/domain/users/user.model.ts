import { model, Schema } from "mongoose";
import { IUser } from "./users";

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre es obligatorio"],
    },
    email: {
      type: String,
      required: [true, "El email es obligatorio"],
    },
    password: {
      type: String,
    },
    img: {
      type: String,
    },
    role: {
      type: String,
      required: [true, "El role es obligatorio"],
      enum: ["ADMIN_ROLE", "USER_ROLE"],
    },
    estado: {
      type: Boolean,
      default: true,
    },
    google: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default model<IUser>("User", UserSchema);
