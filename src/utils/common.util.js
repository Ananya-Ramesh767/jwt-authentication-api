import { randomUUID } from "node:crypto";

export const random_id = (prefix = "id:") => {
  return `${prefix}_${randomUUID()}`;
};
