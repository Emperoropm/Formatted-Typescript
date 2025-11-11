import {Product} from "../models/product.model"; 
import {pool} from "../config/database";
import {ProductSql} from "../sql/product.sql";

export class ProductService{
  async  getAll():Promise<Product[]>{
    const result = await pool.query(ProductSql.getAll);
    return result.rows;
    }

    async insertProduct(product: Omit<Product,"id">):Promise<Product>{
        const result= await pool.query(ProductSql.insert,[product.name,product.price,product.description,product.quantity]);
        return result.rows[0];
    }

    async deleteProduct(id:number):Promise<void>{
        const result= await pool.query(ProductSql.delete,[id]);

    }

    async updateProduct(product:Product,id:number):Promise<Product>{
        const result = await pool.query(ProductSql.update,[product.name,product.price,product.description,product.quantity,product.id]);
        return result.rows[0];
    }

    async getProductById(id:number):Promise<Product>{
        const result = await pool.query(ProductSql.getById,[id]);
        return result.rows[0];
    }

    
}