import express from "express";
import Productrouter from "./route/product.route";
import UserRouter from "./route/user.route";
import LogbookRouter from "./route/logbook.route";
import { errorHandler } from "./middleware/errorhandler";
import AuthRouter from "./route/auth.route";
const app =express();

app.use(express.json());
app.use("/product",Productrouter);
app.use("/user",UserRouter);
app.use("/logbook",LogbookRouter);
app.use("/auth",AuthRouter);
app.use(errorHandler);


export default app;