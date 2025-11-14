"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_controller_1 = require("../controllers/product.controller");
const router = (0, express_1.Router)();
let productController = new product_controller_1.ProductController();
router.post("/", (request, response) => {
    productController.insertProduct(request, response);
});
router.get("/", (request, response) => {
    productController.getProduct(request, response);
});
router.get("/:id", (request, response) => {
    productController.getProductById(request, response);
});
router.patch("/", (request, response) => {
    productController.updateProduct(request, response);
});
router.delete("/:id", (request, response) => {
    productController.deleteProduct(request, response);
});
router.post("/", (request, response) => {
});
exports.default = router;
//# sourceMappingURL=product.route.js.map