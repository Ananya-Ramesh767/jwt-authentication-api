import jwt from "jsonwebtoken";
import { STATUS_CODE } from "../constants/index.js";
import { config } from "../config/index.js";
import { tokens } from "../schema/index.js";

export const verify_token = async (req, res, next) => {
  try {
    const auth_header = req.headers.authorization;

    if (!auth_header) {
      return res.status(STATUS_CODE.AUTHORIZATION_HEADER_MISSING).json({
        status: 0,
        message: "Authorization header missing",
      });
    }

    const [scheme, token] = auth_header.split(" ");

    if (scheme !== "Bearer" || !token) {
      return res.status(STATUS_CODE.AUTHORIZATION_HEADER_MISSING).json({
        status: 0,
        message: "Invalid authorization",
      });
    }

    const decoded = jwt.verify(token, config.app.JWT_ACCESS_SECRET);

    const existing_token = await tokens.findOne({
      user_id: decoded.user_id,
      access_token: token,
    });

    if (!existing_token) {
      return res.status(STATUS_CODE.AUTHORIZATION_HEADER_MISSING).json({
        status: 0,
        message: "Token not found or logged out",
      });
    }

    req.user = decoded;
    req.user.token = token;

    next();
  } catch (error) {
    return res.status(STATUS_CODE.AUTHORIZATION_HEADER_MISSING).json({
      status: 0,
      message: "Invalid or expired access token",
    });
  }
};

export const verify_refresh_token = async (req, res,next) => {
  try {
    const auth_header = req.headers.authorization;

    if (!auth_header) {
      return res.status(STATUS_CODE.AUTHORIZATION_HEADER_MISSING).json({
        status: 0,
        message: "Authorization header missing",
      });
    }

    const [scheme, token] = auth_header.split(" ");

    if (scheme !== "Bearer" || !token) {
      return res.status(STATUS_CODE.AUTHORIZATION_HEADER_MISSING).json({
        status: 0,
        message: "Invalid authorization",
      });
    }

    const decoded = jwt.verify(token, config.app.JWT_REFRESH_SECRET);

    const existing_token = await tokens.findOne({
      user_id: decoded.user_id,
      refresh_token: token,
    });

    if (!existing_token) {
      return res.status(STATUS_CODE.AUTHORIZATION_HEADER_MISSING).json({
        status: 0,
        message: "Token not found or logged out",
      });
    }

    req.user = decoded;
    req.user.token = token;

    next();
  } catch (error) {
    console.error(error.message);
    return res.status(STATUS_CODE.AUTHORIZATION_HEADER_MISSING).json({
      status: 0,
      message: "Invalid or expired refresh token",
    });
  }
};
