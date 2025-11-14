"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogbookController = void 0;
const logbook_model_1 = require("../models/logbook.model");
const logbook_service_1 = require("../services/logbook.service");
const class_validator_1 = require("class-validator");
const app_error_1 = require("../error/app.error");
class LogbookController {
    logbookService;
    constructor() {
        this.logbookService = new logbook_service_1.LogbookService();
    }
    async insertLogbook(request, response, next) {
        try {
            let logbook = new logbook_model_1.Logbook(request.body.id, request.body.unit_no, request.body.topic, request.body.teaching_learning_activites, request.body.teaching_materials, request.body.no_of_students, request.body.remarks);
            const errors = await (0, class_validator_1.validate)(logbook);
            if (errors.length > 0) {
                const validationError = {};
                for (const err of errors) {
                    if (err.constraints) {
                        const message = Object.values(err.constraints);
                        if (message.length > 0 && typeof message[0] === "string") {
                            validationError[err.property] = message[0];
                        }
                    }
                }
                throw new app_error_1.AppError("validation failed", 400, validationError);
            }
            const result = await this.logbookService.insertQuery(request.body);
            response.status(201).json({
                message: "Successully inserted",
                data: result
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.LogbookController = LogbookController;
//# sourceMappingURL=logbook.controller.js.map