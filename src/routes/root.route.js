import express from "express";
import {user_router} from "./user.route.js";

export const root_router = express.Router();

root_router.use("/user", user_router);
export default root_router;
