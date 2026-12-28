import { STATUS_CODE } from "../constants/index.js";

export const input_validation = (schema, source = "body") => {
  return (res, req, next) => {
    const { error, value } = schema.validate(req[source]);
    if (error) {
      return res
        .status(STATUS_CODE.BAD_REQUEST)
        .json({ status: 0, message: error.details[0].messages });
    }
    if (source == "query") {
      req.Q = value;
    } else {
      req[source] = value;
    }
    next();
  };
};
