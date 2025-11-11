import { Product } from "../models/product.model";
import { ProductService } from "../services/product.service";
import { Request, Response } from "express";
export class ProductController {

    productService: ProductService;
    constructor() {
        this.productService = new ProductService();
    }

    async insertProduct(request: Request, response: Response): Promise<void> {
        //let product=new Product(request.body.id,request.body.name,request.body.price,request.body.description,request.body.quantity);
        const result = await this.productService.insertProduct(request.body);
        response.status(201).json({
            message: "Successfully inserted",
            data: result
        });

    }

    async getProduct(request: Request, response: Response): Promise<void> {
        const result = await this.productService.getAll();
        response.status(200).json({
            message: "Successfully Fetched",
            data: result
        });

    }

    async updateProduct(request: Request, response: Response): Promise<void> {
        const result = await this.productService.updateProduct(request.body, parseInt(request.params.id!));
        response.status(200).json({
            message: "Successfully Updated",
            data: result
        });

    }

    async deleteProduct(request: Request, response: Response): Promise<void> {
        const result = await this.productService.deleteProduct(parseInt(request.params.id!));
        response.status(200).json({
            message: "Deleted successfully"
        });

    }

     async getProductById(request: Request, response: Response): Promise<void> {
        const result = await this.productService.getProductById(parseInt(request.params.id!));
        response.status(200).json({
            message: "Fetched successfully",
            data:result
        });

    }

}