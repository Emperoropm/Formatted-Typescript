"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const logbook_controller_1 = require("../controllers/logbook.controller");
const express_1 = require("express");
const router = (0, express_1.Router)();
let logbookController = new logbook_controller_1.LogbookController();
router.post("/", (request, response, next) => {
    logbookController.insertLogbook(request, response, next);
});
exports.default = router;
//# sourceMappingURL=logbook.route.js.map