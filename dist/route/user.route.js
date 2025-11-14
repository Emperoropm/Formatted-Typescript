"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controler_1 = require("../controllers/user.controler");
const router = (0, express_1.Router)();
let userController = new user_controler_1.Usercontroller();
router.post("/", (request, response) => {
    userController.registerUser(request, response);
});
router.post("/login", (request, response) => {
    userController.loginUser(request, response);
});
exports.default = router;
//# sourceMappingURL=user.route.js.map