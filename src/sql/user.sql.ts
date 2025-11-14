export const userSql={
    registerQuery:"Insert into admin (username,password) values($1,$2)",
    loginQuery:"Select * from admin where username=$1"
};