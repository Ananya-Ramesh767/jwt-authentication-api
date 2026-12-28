import dotenv from "dotenv";
dotenv.config();

export const client_config = {
  MONGOOSE_URL: process.env.MONGOOSE_URL,
};
