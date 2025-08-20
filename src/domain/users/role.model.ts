import { model, Schema } from "mongoose";

const RoleSchema = new Schema({
  name: {
    type: String,
    required: [true, "El nombre es obligatorio"],
  },
});

export const Role = model("Role", RoleSchema);
