const express = require("express");
const multer = require("multer");
const blogController = require("../controllers/blog.controller");
const identifyUser = require("../middleware/middleware");

const upload = multer({ storage: multer.memoryStorage() });

const blogRouter = express.Router();

// Create Blog
blogRouter.post("/", upload.single("image"), identifyUser, blogController.handleBlogCreation);

// Get all blog
blogRouter.get("/", blogController.handleAllBlog);
// Get blog based on id
blogRouter.get("/:blogId", blogController.handleBlogOnId);

// Delete blog based on id
blogRouter.delete("/:blogId", identifyUser, blogController.handleBlogDeleteOnId);

module.exports = blogRouter;
