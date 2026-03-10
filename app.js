require("dotenv").config();
const express = require("express");
const path = require("path");
//const cors = require("cors");

const Databaseconnection = require("./app/config/dbcon");
const app = express();
Databaseconnection();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
//app.use(cors());
const registerRouter = require("./app/router/authRouter");
const ProductRouter = require("./app/router/productRouter");
app.use("/api/v1", registerRouter);
app.use("/api/v1", ProductRouter);
app.use(express.static(path.join(__dirname, "public")));
const PORT = 5050;
app.listen(PORT, () => {
  console.log("serever running on", PORT);
});
