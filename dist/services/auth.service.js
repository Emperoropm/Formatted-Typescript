"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const database_1 = require("../config/database");
const app_error_1 = require("../error/app.error");
const auth_sql_1 = require("../sql/auth.sql");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
class AuthService {
    async findUserByEmail(email) {
        const result = await database_1.pool2.query(auth_sql_1.authSql.findUserByEmail, [email]);
        return result.rows[0];
    }
    async insertQuery(userAuth) {
        const user = await this.findUserByEmail(userAuth.email);
        if (user)
            throw new app_error_1.AppError("Email already registered", 409, { email: "The email is already used" });
        const hashPassword = await bcryptjs_1.default.hash(userAuth.password, 10);
        const result = await database_1.pool2.query(auth_sql_1.authSql.insert, [userAuth.name, userAuth.email, hashPassword, userAuth.role]);
        return result.rows[0];
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map