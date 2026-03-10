const UserModel = require("../model/Authuser");
const jwt = require("jsonwebtoken");
const bycript = require("bcryptjs");

class userregistercontrroller {
  //Register
  async regsiter(req, res) {
    console.log(req.body);
    try {
      const { name, email, password } = req.body;
      const existemail = await UserModel.findOne({ email });
      if (existemail) {
        return res.status(400).json({
          success: false,
          message: "email alredy exist",
        });
      }
      const salt = await bycript.genSalt(10);
      const hashpassword = await bycript.hash(password, salt);
      const data = new UserModel({
        name,
        email,
        password: hashpassword,
      });
      await data.save();
      return res.status(200).json({
        success: true,
        data: {
          name: data.name,
          email: data.email,
          password: data.password,
        },
        message: "user create successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "internel server error",
      });
    }
  }
  //login
  async login(req, res) {
    try {
      const { email, password } = req.body;

      const user = await UserModel.findOne({ email });

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid credentials",
        });
      }

      const matchpassword = await bycript.compare(password, user.password);

      if (!matchpassword) {
        return res.status(401).json({
          success: false,
          message: "Invalid credentials",
        });
      }

      const token = jwt.sign(
        {
          id: user._id,
          email: user.email,
        },
        process.env.JWT_SECRET_KEY,
        {
          expiresIn: "1d",
        },
      );

      return res.status(200).json({
        success: true,
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          token: token,
        },
        message: "Login successfully",
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  }
}

//export controller
module.exports = new userregistercontrroller();
