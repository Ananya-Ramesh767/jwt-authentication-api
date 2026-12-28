import express from "express";
import { STATUS_CODE } from "../constants/index.js";
import { verify_token } from "../middleware/auth.middleware.js";

export const verify_router = express.Router();

verify_router.get("/", verify_token, (req, res) => {
  return res.status(STATUS_CODE.OK).json({
    status: 1,
    message: "Access granted",
    data: req.user,
  });
});

export default verify_router;
