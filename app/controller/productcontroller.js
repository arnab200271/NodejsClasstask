const productModel = require("../model/productmodel");
class ProductController {
  async createProduct(req, res) {
    //create product
    try {
      const { title, description, price } = req.body;

      const data = await productModel.create({
        title,
        description,
        price,
        createdBy: req.user.id,
      });

      return res.status(200).json({
        success: true,
        data: data,
        message: "Product created successfully",
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  }
  //get all product
  async getAllproduct(req, res) {
    try {
      const data = await productModel.find();

      return res.status(200).json({
        success: true,
        data: data,
        message: "Product created successfully",
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  }
  //update product'
  async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const { title, description, price } = req.body;

      const product = await productModel.findById(id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }

      const updateData = await productModel.findByIdAndUpdate(
        id,
        { title, description, price },
        { new: true },
      );

      return res.status(200).json({
        success: true,
        data: updateData,
        message: "Product updated successfully",
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  }
  //
}
module.exports = new ProductController();
