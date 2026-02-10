const ProductModel = require("../model/productModel");

class productController {
  async createProduct(req, res) {
    try {
      const { image, name, size, color, price, brand, desc, catagory} = req.body;
      const data = new ProductModel({
        image,
        name,
        size,
        color,
        price,
        brand,
        desc,
        catagory
        
      });

      const productData = await data.save();

      return res.status(201).json({
        success: true,
        message: "Product created!",
        data: productData,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getAllProducts(req, res) {
    try {
      const products = await ProductModel.find();
      return res.status(200).json({
        success: true,
        message: "Product list",
        total: products.length,
        data: products,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getProductById(req, res) {
    try {
      const id = req.params.id;
      const product = await ProductModel.findById(id);

      if (!product) {
        return res.status(400).json({
          success: false,
          message: "product is not found",
        });
      }
      return res.status(200).json({
        success: true,
        message: "Product Details",
        data: product,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateProduct(req, res) {
    try {
      const id = req.params.id;
      const product = await ProductModel.findByIdAndUpdate(id, req.body, {
        new: true,
      });

      if (!product) {
        return res.status(400).json({
          success: false,
          message: "product is not found",
        });
      }
      return res.status(200).json({
        success: true,
        message: "Product updated",
        data: product,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteProduct(req, res) {
    try {
      const id = req.params.id;
      const product = await ProductModel.findByIdAndUpdate(id);

      if (!product) {
        return res.status(400).json({
          success: false,
          message: "product is not found",
        });
      }
      return res.status(200).json({
        success: true,
        message: "Product deleted!",
        data: product,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async searchProduct(req, res) {
    try {
      const { search, size, color, minPrice, maxPrice, brand } = req.query;
      let query = {};

      if (search) {
        query.$or = [
          { name: { $regex: search, $options: "i" } }, 
          { desc: { $regex: search, $options: "i" } }
        ];
      }
      if (size) {
        const sizeArray = Array.isArray(size) ? size : size.split(",");
        query.size = { $in: sizeArray };
      }
      if (color) {
        const colorArray = Array.isArray(color) ? color : color.split(",");
        query.color = { $in: colorArray };
      }
      if (brand) {
        const brandArray = Array.isArray(brand) ? brand : brand.split(",");
        query.brand = { $in: brandArray };
      }
      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice); 
        if (maxPrice) query.price.$lte = Number(maxPrice); 
      }

      const products = await ProductModel.find(query);

      return res.status(200).json({
        success: true,
        message: "Filtered products fetched successfully",
        count: products.length,
        data: products,
      });

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new productController();
