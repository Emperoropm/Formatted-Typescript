import { UserService } from "../services/user.service";
import { Request, Response } from "express";
export declare class Usercontroller {
    userService: UserService;
    constructor();
    registerUser(request: Request, response: Response): Promise<void>;
    loginUser(request: Request, response: Response): Promise<void>;
}
//# sourceMappingURL=user.controler.d.ts.map