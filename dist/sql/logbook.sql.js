"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logbookSql = void 0;
exports.logbookSql = {
    insert: "Insert into logbook (unit_no,topic,teaching_learning_activities,teaching_materials,no_of_students,remarks) values($1,$2,$3,$4,$5,$6) returning *",
    getAll: "Select * from logbook order by id DESC",
    update: "Update logbook Set(unit_no=$1,topic=$2,teaching_learning_activities=$3,teaching_materials=$4,no_of_students=$5,remarks=$6) where id=$7",
    delete: "Delete from logbook where id=$1"
};
//# sourceMappingURL=logbook.sql.js.map