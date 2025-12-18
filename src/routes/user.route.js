const express = require("express");
const {
  getAllUsers,
  deleteUser,
  updateUser,
} = require("../controllers/user.controller");

const route = express.Router();

route.get("/", getAllUsers);
route.delete("/", deleteUser);
route.put("/", updateUser);

module.exports = route;
