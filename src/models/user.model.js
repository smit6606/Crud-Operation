const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  name: String,
  email: String,
  password: String,
  gender: String,
  about: String,
  create_at: String,
  update_at: String,
});

module.exports = mongoose.model("Users", userSchema, "Users");
