import express from "express";
import cors from "cors";
import morgan from "morgan";
import { authRouter } from "./routes/auth.route.js";
// import { expenseRouter } from "./routes/expense.route.js";
import { env } from "./config/env.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/auth", authRouter);
// app.use("/expenses", expenseRouter);

app.use(notFoundMiddleware);
// console.log("notfound");
app.use(errorMiddleware);
// console.log("err");

// const PORT = 1111;

app.listen(env.PORT, (err) => {
  if (err) {
    console.log(err);
    process.exit(1);
  }
  console.log(`serve running on port: ${env.PORT}`);
});
