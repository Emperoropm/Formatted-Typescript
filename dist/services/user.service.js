"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const database_1 = require("../config/database");
const user_sql_1 = require("../sql/user.sql");
class UserService {
    async registerUser(user) {
        const result = await database_1.pool2.query(user_sql_1.userSql.registerQuery, [user.username, user.password]);
        return result.rows[0];
    }
    async loginUser(user) {
        const result = await database_1.pool2.query(user_sql_1.userSql.loginQuery, [user.username]);
        if (result.rows.length === 0) {
            throw new Error("User not found");
        }
        const dbUser = result.rows[0];
        if (user.password !== dbUser.password) {
            throw new Error("Invalid Username or password");
        }
        console.log("Login successful for user:", dbUser.username);
        return dbUser;
    }
}
exports.UserService = UserService;
//# sourceMappingURL=user.service.js.map