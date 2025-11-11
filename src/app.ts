import express from "express";
import Productrouter from "./route/product.route";
const app =express();

app.use(express.json());
app.use("/product",Productrouter);

export default app;