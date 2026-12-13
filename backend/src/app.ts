import express from "express";
import authRouter from "./routers/auth.routes";
import userRouter from "./routers/user.routes";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(cookieParser());


app.get("/", (req, res) => {
    res.send("CEX API IS RUNNING >>>>");
})

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
export default app;