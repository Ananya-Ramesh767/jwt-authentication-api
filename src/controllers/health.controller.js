import { STATUS_CODE } from "../constants/index.js";

export const health_controller = (req, res, next) => {
  try {
    res
      .status(STATUS_CODE.OK)
      .json({ status: 1, data: { message: "RUNNING PROGRESS" } });
  } catch (error) {
    console.error(error.message);
    res
      .status(STATUS_CODE.INTERNAL_SERVER_ERROR)
      .json({ status: 0, message: "INTERNAL SERVER ERROR" });
  }
};

export const status_controller = (req, res, next) => {
  try {
    res.status(STATUS_CODE.OK).json({ status: 1, data: { message: "TRUE" } });
  } catch (error) {
    console.error(error.message);
    res
      .status(STATUS_CODE.INTERNAL_SERVER_ERROR)
      .json({ status: 0, message: "INTERNAL SERVER ERROR" });
  }
};
