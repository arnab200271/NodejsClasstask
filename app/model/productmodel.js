const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const Productmodel = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "classtask",
    },
});

const productmodels = mongoose.model("classtaskproduct", Productmodel);
module.exports = productmodels;
