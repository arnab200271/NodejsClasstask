const express = require('express')
const router = express.Router()

//controller
const authcontroller = require("../controller/authcontroller")

//Set Router
 router.post("/register",authcontroller.regsiter)
 router.post("/login",authcontroller.login)

 //export router
 module.exports = router