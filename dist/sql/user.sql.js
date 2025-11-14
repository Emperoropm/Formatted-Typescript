"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userSql = void 0;
exports.userSql = {
    registerQuery: "Insert into admin (username,password) values($1,$2)",
    loginQuery: "Select * from admin where username=$1"
};
//# sourceMappingURL=user.sql.js.map