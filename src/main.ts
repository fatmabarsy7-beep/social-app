import express, { NextFunction, Request, Response } from "express";
import authRouter from "./auth/auth.route.js";
import userRouter from "./user/user.route.js";
import followRouter from "./follow/follow.route.js";
import postRouter from "./post/post.route.js";
import commentRouter from "./comment/comment.route.js";
import { AppError } from "./lib/error/error.js";

const app = express();
app.use(express.json());
app.use("/auth", authRouter);
app.use("/users", userRouter);
app.use("/follow", followRouter);
app.use("/posts", postRouter);
app.use("/comments", commentRouter);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  const statusCode = err instanceof AppError ? err.statusCode :
    err.name === "ValidationError" || err.name === "CastError" ? 400 : 500;
  res.status(statusCode).json({ success: false, message: err.message || "Something went wrong" });
});
export default app;
