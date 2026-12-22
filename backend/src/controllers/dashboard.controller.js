import { StatusCodes } from "http-status-codes";
import { getDashboardData } from "../repositories/dashboard.repository.js";
import { handleError, handleSuccess } from "../utils/response.util.js";

const dashboardController = async (req, res) => {
  try {
    const data = await getDashboardData(req.user._id);
    return handleSuccess(res, StatusCodes.OK, "Dashboard retrieved", data);
  } catch (error) {
    return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, error.message);
  }
};

export default dashboardController;
