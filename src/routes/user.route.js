import express from "express";

import {
  registration_process_controller,
  login_process_controller,
  logout_process_controller,
  new_access_token_controller,
} from "../controllers/index.js";

import { input_validation, verify_refresh_token } from "../middleware/index.js";

import { registration_valid, login_valid } from "../joi/index.js";
import { verify_token } from "../middleware/index.js";

export const user_router = express.Router();

user_router.post(
  "/register",
  input_validation(registration_valid, "body"),
  registration_process_controller,
);

user_router.post(
  "/login",
  input_validation(login_valid, "body"),
  login_process_controller,
);

user_router.post("/logout", verify_token, logout_process_controller);

user_router.post("/refresh", verify_refresh_token, new_access_token_controller);

export default user_router;
