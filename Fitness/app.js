import express, { json, urlencoded } from "express";
import cors from "cors";
import morgan from 'morgan';
import userRouter from "./routers/User.router.js";
import giftRouter from "./routers/Gift.router.js";
import taskRouter from "./routers/Task.router.js"; 
import orderRouter from "./routers/order.router.js";
import { connectDB } from "./config/db.js";
import { config } from 'dotenv';
import { errorHandler, urlNotFound } from "./middlewares/errors.middlware.js";

config();

const app = express();
connectDB("fitnessDB");
const port = 3000;

app.use(json());
app.use(urlencoded({ extended: true }));

app.use(morgan("dev"));
app.use(cors());

// הגדרת תיקיות סטטיות
app.use(express.static('public')); // קיימת
app.use(express.static('src'));    // הוספה כדי לגשת ל-src/html, src/css, src/js, src/image
//למחוק?
app.use('/pictures', express.static('pictures'));

// Routes
app.use("/user", userRouter);
app.use("/gift", giftRouter);
app.use("/task", taskRouter);
app.use("/order", orderRouter);

// Middleware
app.use(urlNotFound); // 404 Handling
app.use(errorHandler); // Error Handling Middleware

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
