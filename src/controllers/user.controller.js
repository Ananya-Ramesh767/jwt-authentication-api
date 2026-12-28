import { STATUS_CODE } from "../constants/index.js";
import {
  registration_process,
  login_process,
  logout_process,
  new_access_token,
} from "../services/index.js";

export const registration_process_controller = async (req, res) => {
  try {
    const { user_name, email, password } = req.body;
    const response = await registration_process({ user_name, email, password });
    if (response.status == 0) {
      return res.status(STATUS_CODE.NOT_FOUND).json(response);
    }
    return res
      .status(STATUS_CODE.OK)
      .json({ status: 1, message: "Registered successfully", data: response });
  } catch (error) {
    console.error(error.message);
    return res
      .status(STATUS_CODE.BAD_REQUEST)
      .json({ status: 0, message: "Bad request" });
  }
};

export const login_process_controller = async (req, res) => {
  try {
    const { email, password } = req.body;
    const response = await login_process({ email, password });
    if (response.status == 0) {
      return res.status(STATUS_CODE.BAD_REQUEST).json(response);
    }
    return res
      .status(STATUS_CODE.OK)
      .json({ status: 1, message: "Login successfully", data: response });
  } catch (error) {
    console.error(error.message);
    return res
      .status(STATUS_CODE.BAD_REQUEST)
      .json({ status: 0, message: "Bad request" });
  }
};

export const logout_process_controller = async (req, res) => {
  try {
    const { user_id } = req.user;
    const access_token = req.user.token;
    const response = await logout_process({ user_id, access_token });
    if (response.status == 0) {
      return res.status(STATUS_CODE.BAD_REQUEST).json(response);
    }
    return res
      .status(STATUS_CODE.OK)
      .json({ status: 1, message: "Logout successfully", data: response });
  } catch (error) {
    console.error(error.message);
    return res
      .status(STATUS_CODE.BAD_REQUEST)
      .json({ status: 0, message: "Bad request" });
  }
};

export const new_access_token_controller = async (req, res) => {
  try {
    const { user_id } = req.user;

    const response = await new_access_token({ user_id });

    if (response.status === 0) {
      return res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json(response);
    }

    return res.status(STATUS_CODE.OK).json(response);

  } catch (error) {
    console.error(error.message);

    return res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
      status: 0,
      message: "Internal Server Error"
    });
  }
};