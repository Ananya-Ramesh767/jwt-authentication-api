import express from "express";
import { health_controller, status_controller } from "../controllers/index.js";

export const health_router = express.Router();

health_router.use("/health", health_controller);
health_router.use("/status", status_controller);

export default health_router;
