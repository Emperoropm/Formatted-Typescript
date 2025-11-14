export const logbookSql={
    insert:"Insert into logbook (unit_no,topic,teaching_learning_activities,teaching_materials,no_of_students,remarks) values($1,$2,$3,$4,$5,$6) returning *"
};