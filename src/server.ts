import dotenv from "dotenv";
import app from "./app.js";
dotenv.config();

const port = process.env.PORT || 2000;
app.listen(port, () => {
console.log("Running at " + port);
});
