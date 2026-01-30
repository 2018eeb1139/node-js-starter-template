import { Info } from "../models/index.js";
import { ApiError } from "../utils/index.js";

export const info = async (id, data) => {
  try {
    await Info.find({});
  } catch (error) {
    throw new ApiError(404, "Not Found");
  }
};
