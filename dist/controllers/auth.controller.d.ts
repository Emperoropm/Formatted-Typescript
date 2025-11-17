import { AuthService } from "../services/auth.service";
import { Request, Response, NextFunction } from "express";
export declare class AuthController {
    userService: AuthService;
    constructor();
    insertUser(request: Request, response: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=auth.controller.d.ts.map