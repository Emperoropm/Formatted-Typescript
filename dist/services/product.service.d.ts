import { Product } from "../models/product.model";
export declare class ProductService {
    getAll(): Promise<Product[]>;
    insertProduct(product: Omit<Product, "id">): Promise<Product>;
    deleteProduct(id: number): Promise<void>;
    updateProduct(product: Product, id: number): Promise<Product>;
    getProductById(id: number): Promise<Product>;
}
//# sourceMappingURL=product.service.d.ts.map