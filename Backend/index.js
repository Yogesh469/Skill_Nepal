
import express from "express";
import connectDb from "./config/db.js";
import dotenv from "dotenv";
import Authroute from "./routes/AuthRoute.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import roadrouter from "./routes/Roadmaproutes.js";
import Reumeanalrouter from "./routes/ResumeAnalroute.js";
import Interviewrouter from "./routes/InterviewRoute.js";
import payrouter from "./routes/PaymentRoute.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: "https://skill-nepal.vercel.app",
    credentials: true
}));

// Connect to MongoDB before handling requests
app.use(async (req, res, next) => {
    try {
        await connectDb();
        next();
    } catch (error) {
        console.error("Database connection failed:", error);
        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

app.get("/", (req, res) => {
    res.send("Hello this is me");
    console.log("This is something special");
});

app.use("/Authapi", Authroute);
app.use("/roadmapapi", roadrouter);
app.use("/resumeanalapi", Reumeanalrouter);
app.use("/interviewapi", Interviewrouter);
app.use("/paymentapi", payrouter);

export default app;
