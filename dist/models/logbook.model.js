"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logbook = void 0;
const class_validator_1 = require("class-validator");
class Logbook {
    id;
    unit_no;
    topic;
    teaching_learning_activites;
    teaching_materials;
    no_of_students;
    remarks;
    constructor(id, unit_no, topic, teaching_learning_activites, teaching_materials, no_of_students, remarks) {
        this.unit_no = unit_no;
        this.remarks = remarks;
        this.teaching_learning_activites = teaching_learning_activites;
        this.teaching_materials = teaching_materials;
        this.topic = topic;
        this.no_of_students = no_of_students;
        this.id = id;
    }
}
exports.Logbook = Logbook;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)({ message: "Unit must be positive" }),
    __metadata("design:type", Number)
], Logbook.prototype, "unit_no", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "Topic must not be empty" }),
    (0, class_validator_1.IsString)({ message: "Topic Must be string" }),
    (0, class_validator_1.MinLength)(3, { message: "Topic must be more then 3 characters" }),
    __metadata("design:type", String)
], Logbook.prototype, "topic", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: "Must be String" }),
    (0, class_validator_1.IsNotEmpty)({ message: "Teaching learning must not be empty" }),
    __metadata("design:type", String)
], Logbook.prototype, "teaching_learning_activites", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: "Must be String" }),
    __metadata("design:type", String)
], Logbook.prototype, "teaching_materials", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)({ message: "Number of student must be positive" }),
    __metadata("design:type", Number)
], Logbook.prototype, "no_of_students", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], Logbook.prototype, "remarks", void 0);
;
//# sourceMappingURL=logbook.model.js.map