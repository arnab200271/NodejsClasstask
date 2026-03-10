const express = require('express')
const router = express.Router()

//controller
const productcontroller = require("../controller/productcontroller")
//authcheck
const autchcheck = require("../middleware/middleware")
//Set Router
//Post product
 router.post("/create/product",autchcheck,productcontroller.createProduct)
 //get all product
 router.get("/product",productcontroller.getAllproduct)
 //update product
 router.put("/update/:id",autchcheck,productcontroller.updateProduct)

 //export router
 module.exports = router