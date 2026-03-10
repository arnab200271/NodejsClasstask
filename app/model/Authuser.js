const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const Authusermodel = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  is_admin: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
  is_verified: {
    type: Boolean,
    default: false,
  },
});

const authmodel = mongoose.model("classtask", Authusermodel);
module.exports = authmodel;
