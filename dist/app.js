"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const product_route_1 = __importDefault(require("./route/product.route"));
const user_route_1 = __importDefault(require("./route/user.route"));
const logbook_route_1 = __importDefault(require("./route/logbook.route"));
const errorhandler_1 = require("./middleware/errorhandler");
const auth_route_1 = __importDefault(require("./route/auth.route"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/product", product_route_1.default);
app.use("/user", user_route_1.default);
app.use("/logbook", logbook_route_1.default);
app.use("/auth", auth_route_1.default);
app.use(errorhandler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map