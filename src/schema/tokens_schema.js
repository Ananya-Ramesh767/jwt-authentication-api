import mongoose from "mongoose";
const token_schema = new mongoose.Schema(
  {
    user_id: {
      type: String,
      required: true,
    },
    access_token: {
      type: String,
      required: true,
    },
    refresh_token: {
      type: String,
      required: true,
    },
    expires_at: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true },
);
token_schema.index({ expires_at: 1},{ expiresAtseconds: 0 });
export const tokens = mongoose.model("Tokens", token_schema);
