"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
const database_1 = require("../config/database");
const product_sql_1 = require("../sql/product.sql");
class ProductService {
    async getAll() {
        const result = await database_1.pool1.query(product_sql_1.ProductSql.getAll);
        return result.rows;
    }
    async insertProduct(product) {
        const result = await database_1.pool1.query(product_sql_1.ProductSql.insert, [product.name, product.price, product.description, product.quantity]);
        return result.rows[0];
    }
    async deleteProduct(id) {
        const result = await database_1.pool1.query(product_sql_1.ProductSql.delete, [id]);
    }
    async updateProduct(product, id) {
        const result = await database_1.pool1.query(product_sql_1.ProductSql.update, [product.name, product.price, product.description, product.quantity, product.id]);
        return result.rows[0];
    }
    async getProductById(id) {
        const result = await database_1.pool1.query(product_sql_1.ProductSql.getById, [id]);
        return result.rows[0];
    }
}
exports.ProductService = ProductService;
//# sourceMappingURL=product.service.js.map