const express = require("express");
const commentController = require("../controllers/comment.controller");
const identifyUser = require("../middleware/middleware");

const commentRouter = express.Router();

// Create comment
commentRouter.post("/blog/:blogId", commentController.handleCommentCreation);
// Get all comment
commentRouter.get("/", identifyUser, commentController.handleAllComment);
// Get comment based on id
commentRouter.get("/blog/:blogId", commentController.handleCommentId);
// Delete comment based on id
commentRouter.delete("/:commentId", identifyUser, commentController.handleCommentDeleteById);

module.exports = commentRouter;
