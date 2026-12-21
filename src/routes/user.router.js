import { Router } from "express";
import { userRegister } from "../controllers/user.controller.js";
import upload from "../middlewares/multer.middleware.js";
const router = Router();

router.route("/register").post(
  upload.fields([
    {
      name: "avatar", //name should match the name of the input field in the frontend form(in our case it is postman... so the name should match the key name in postman)
      maxCount: 1,
    },
    {
      name: "coverImage",
      maxCount: 1,
    },
  ]),
  userRegister
);

export default router;
