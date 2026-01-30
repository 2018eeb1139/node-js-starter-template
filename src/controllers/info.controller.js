import { StatusCodes } from "http-status-codes";
import { infoService } from "../services/index.js";

export const info = async (req, res) => {
  try {
    await infoService.info();
    return res.status(StatusCodes.OK).json({
      success: true,
      message: "API is live",
      error: {},
      data: {},
    });
  } catch (error) {
    next(error);
  }
};
