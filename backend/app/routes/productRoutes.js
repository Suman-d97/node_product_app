const express = require("express");
const productController = require("../controller/productController");
const route = express.Router();

route.post("/product/create", productController.createProduct);
route.get("/products", productController.getAllProducts);
route.get("/product/:id", productController.getProductById);
route.put("/product/:id", productController.updateProduct);
route.delete("/product/:id", productController.deleteProduct)


route.get("/products/search", productController.searchProduct)



module.exports = route;
