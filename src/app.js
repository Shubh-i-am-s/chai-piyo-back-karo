import express from "express";
import cookieParser from "cookie-parser";
const app = express();

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

//this is where we declare the import statment in app.js file for other routes as well. we can import all the routes here and declare them in app.use

//import routes
import userRouter from "./routes/user.router.js";

//declare routes
//ap.use is used instaed of app.get as the route and controller function are written in separate files
app.use("/api/v1/users", userRouter);

export default app;
