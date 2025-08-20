import { Router } from "express";
import { getUsers, postUser } from "./users.controller";
import { authenticate } from "../../middlewares/firebase.auth";
import {
  emailExist,
  errorExist,
  isAdminRole,
  isValidRole,
} from "../../middlewares/fieldsValidator";
import { check } from "express-validator";

const router = Router();

router.get("/", getUsers);
router.post(
  "/",
  [
    isAdminRole,
    check("name", "name es obligatoriado").not().isEmpty(),
    check("password", "el passwaord debe tener almenos 6 chars").isLength({
      min: 6,
    }),
    check("email", "el valor no es sun email válido").isEmail(),
    check("email").custom(emailExist),
    check("role").custom(isValidRole),
    errorExist,
  ],
  postUser
);

export default router;
