"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Usercontroller = void 0;
const user_service_1 = require("../services/user.service");
class Usercontroller {
    userService;
    constructor() {
        this.userService = new user_service_1.UserService;
    }
    async registerUser(request, response) {
        const result = await this.userService.registerUser(request.body);
        response.status(201).json({
            message: "Successfully created",
            data: result
        });
    }
    async loginUser(request, response) {
        try {
            const result = await this.userService.loginUser(request.body);
            response.status(200).json({
                message: "Logged in successfull",
                data: result
            });
        }
        catch (error) {
            response.status(401).json({
                message: error.message || "Login failed"
            });
        }
        {
        }
    }
}
exports.Usercontroller = Usercontroller;
//# sourceMappingURL=user.controler.js.map