import { ProductService } from "../services/product.service";
import { Request, Response } from "express";
export declare class ProductController {
    productService: ProductService;
    constructor();
    insertProduct(request: Request, response: Response): Promise<void>;
    getProduct(request: Request, response: Response): Promise<void>;
    updateProduct(request: Request, response: Response): Promise<void>;
    deleteProduct(request: Request, response: Response): Promise<void>;
    getProductById(request: Request, response: Response): Promise<void>;
}
//# sourceMappingURL=product.controller.d.ts.map