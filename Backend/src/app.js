const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());

// Router require
const authRouter = require("../src/routes/auth.route");
const blogRouter = require("../src/routes/blog.route");
const commentRouter = require("../src/routes/comment.route");

// Route prefix
app.use("/api/auth", authRouter);
app.use("/api/blog", blogRouter);
app.use("/api/comment", commentRouter);

module.exports = app;
