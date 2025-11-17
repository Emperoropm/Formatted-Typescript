import { validate } from "class-validator";
import { UserAuth } from "../models/auth.model";
import { AuthService } from "../services/auth.service";
import { Request, Response, NextFunction } from "express";
import { AppError } from "../error/app.error";

export class AuthController {
    userService: AuthService;
    constructor() {
        this.userService = new AuthService;
    }

    async insertUser(request: Request, response: Response, next: NextFunction): Promise<void> {

        try {
            let user = new UserAuth(request.body.id, request.body.name, request.body.email, request.body.password, request.body.role);
            const errors = await validate(user);
            if (errors.length > 0) {
                const validationError: Record<string, string> = {};
                for (const err of errors) {
                    if (err.constraints) {
                        const message = Object.values(err.constraints);
                        if (message.length > 0 && typeof message[0] === "string") {
                            validationError[err.property] = message[0];
                        }
                    }
                }
                throw new AppError("validation failed", 400, validationError);
            }
            const result = await this.userService.insertQuery(request.body);
            response.status(201).json({
                message: "Successully inserted",
                data: result
            });

        } catch (error) {
            next(error);
        }
    }
}