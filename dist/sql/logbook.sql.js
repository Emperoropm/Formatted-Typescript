"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logbookSql = void 0;
exports.logbookSql = {
    insert: "Insert into logbook (unit_no,topic,teaching_learning_activities,teaching_materials,no_of_students,remarks) values($1,$2,$3,$4,$5,$6) returning *"
};
//# sourceMappingURL=logbook.sql.js.map