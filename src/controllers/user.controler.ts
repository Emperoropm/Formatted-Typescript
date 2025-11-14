import { User } from "../models/user.model";
import { UserService } from "../services/user.service";
import { Request, Response } from "express";


export class Usercontroller {
    userService: UserService;
    constructor() {
        this.userService = new UserService;
    }


    async registerUser(request: Request, response: Response): Promise<void> {
        const result = await this.userService.registerUser(request.body);
        response.status(201).json({
            message: "Successfully created",
            data: result
        });


    }


    async loginUser(request: Request, response: Response): Promise<void> {
        try {
            const result = await this.userService.loginUser(request.body);
            response.status(200).json({
                message: "Logged in successfull",
                data: result
            });
        } catch (error: any) {
            response.status(401).json({
                message: error.message || "Login failed"
            });
        }
        {

        }
    }
}