const commentModel = require("../models/comment.model");

async function handleCommentCreation(req, res) {
  const { name, commentText } = req.body;
  const { blogId } = req.params;

  if (!name || !commentText) {
    return res.status(400).json({
      msg: "All field is required."
    });
  }

  if (!blogId) {
    return res.status(400).json({
      msg: "Blog id is required."
    });
  }

  try {
    const comment = await commentModel.create({
      blogId,
      name,
      commentText
    });

    return res.status(201).json({
      msg: "Comment created successfully",
      comment
    });
  } catch (error) {
    console.error("Comment creation error: ", error.message);
    return res.status(500).json({
      msg: "Internal server error."
    });
  }
}

async function handleAllComment(req, res) {
  try {
    const comment = await commentModel.find();

    return res.status(200).json({
      msg: "Comment fetched successfully.",
      comment
    });
  } catch (error) {
    console.error("Comment error: ", error.message);
    return res.status(500).json({
      msg: "Internal server error."
    });
  }
}

async function handleCommentId(req, res) {
  const { blogId } = req.params;

  if (!blogId) {
    return res.status(400).json({
      msg: "Blog id is required."
    });
  }

  try {
    const comment = await commentModel.find({ blogId });

    if (!comment) {
      return res.status(404).json({
        msg: "Comment doesn't exist"
      });
    }

    return res.status(200).json({
      msg: "Comment based on id fetched successfully.",
      comment
    });
  } catch (error) {
    console.error("Get comment based on id error: ", error.message);
    return res.status(500).json({
      msg: "Internal server error."
    });
  }
}

async function handleCommentDeleteById(req, res) {
  const { commentId } = req.params;

  if (!commentId) {
    return res.status(400).json({
      msg: "Blog id is required."
    });
  };

  try {
    const comment = await commentModel.findByIdAndDelete(commentId);

    if (!comment) {
      return res.status(404).json({
        msg: "Comment doesn't exist."
      });
    }

    return res.status(200).json({
      msg: "Comment deleted successfully."
    });
  } catch (error) {
    console.error("Blog delete by id error: ", error.message);
    return res.status(500).json({
      msg: "Internal server error."
    });
  }
}

module.exports = {
  handleCommentCreation,
  handleAllComment,
  handleCommentId,
  handleCommentDeleteById
}
