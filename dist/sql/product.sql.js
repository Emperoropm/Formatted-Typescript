"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductSql = void 0;
exports.ProductSql = {
    getAll: "Select * from product Order by id DESC",
    insert: "Insert into product (name,price,description,quantity) Values ($1,$2,$3,$4) returning *",
    update: "Update product set name=$1,price=$2,description=$3,quantity=$4 where id=$5",
    getById: "Select * from product where id=$1",
    delete: "Delete from product where id=$1"
};
//# sourceMappingURL=product.sql.js.map