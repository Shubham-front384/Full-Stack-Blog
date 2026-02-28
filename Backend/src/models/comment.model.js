const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  blogId: {
    type: String,
    required: [true, "Blog id is required."]
  },
  name: {
    type: String,
    required: [true, "Name is required."]
  },
  commentText: {
    type: String,
    required: [true, "Description is required."]
  }
}, { timestamps: true });

const commentModel = mongoose.model("comment", commentSchema);

module.exports = commentModel;
