import express from "express";
import authRouter from "./routers/auth.routes";
const app = express();
app.use(express.json());



app.get("/", (req, res) => {
    res.send("CEX API IS RUNNING >>>>");
})

app.use("/api/auth", authRouter);

export default app;