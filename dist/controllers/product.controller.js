"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductController = void 0;
const product_service_1 = require("../services/product.service");
class ProductController {
    productService;
    constructor() {
        this.productService = new product_service_1.ProductService();
    }
    async insertProduct(request, response) {
        //let product=new Product(request.body.id,request.body.name,request.body.price,request.body.description,request.body.quantity);
        const result = await this.productService.insertProduct(request.body);
        response.status(201).json({
            message: "Successfully inserted",
            data: result
        });
    }
    async getProduct(request, response) {
        const result = await this.productService.getAll();
        response.status(200).json({
            message: "Successfully Fetched",
            data: result
        });
    }
    async updateProduct(request, response) {
        const result = await this.productService.updateProduct(request.body, parseInt(request.params.id));
        response.status(200).json({
            message: "Successfully Updated",
            data: result
        });
    }
    async deleteProduct(request, response) {
        const result = await this.productService.deleteProduct(parseInt(request.params.id));
        response.status(200).json({
            message: "Deleted successfully"
        });
    }
    async getProductById(request, response) {
        const result = await this.productService.getProductById(parseInt(request.params.id));
        response.status(200).json({
            message: "Fetched successfully",
            data: result
        });
    }
}
exports.ProductController = ProductController;
//# sourceMappingURL=product.controller.js.map