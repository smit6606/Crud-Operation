const { StatusCodes } = require("http-status-codes");
const { errorResponse, successResponse } = require("../utils/responseFormat");
const { MSG } = require("../utils/message");
const UserService = require("../services/auth.service");

const moment = require("moment");

const userService = new UserService();

exports.getAllUsers = async (req, res) => {
  try {
    const allUsers = await userService.fetchAllUsers();
    return res.json(
      successResponse(StatusCodes.OK, false, MSG.USERS_SUCCESS, allUsers)
    );
  } catch (err) {
    console.log(err);
    return res.json(
      errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, true, MSG.SERVER_ERROR)
    );
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const deletedUser = await userService.deleteUser(req.user._id);

    if (!deletedUser) {
      return res.json(
        errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, true, MSG.SERVER_ERROR)
      );
    }
    return res.json(
      successResponse(StatusCodes.OK, false, MSG.USER_DELETED, deletedUser)
    );
  } catch (err) {
    console.log(err);
    return res.json(
      errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, true, MSG.SERVER_ERROR)
    );
  }
};

exports.updateUser = async (req, res) => {
  try {
    console.log(req.body);

    req.body.update_at = moment().format("DD/MM/YYYY, h:mm:ss a");

    const updatedUser = await userService.updateUser(req.user._id, req.body);

    if (!updatedUser) {
      return res.json(
        errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, true, MSG.SERVER_ERROR)
      );
    }
    return res.json(
      successResponse(StatusCodes.OK, false, MSG.USER_UPDATED, updatedUser)
    );
  } catch (err) {
    console.log(err);
    return res.json(
      errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, true, MSG.SERVER_ERROR)
    );
  }
};
