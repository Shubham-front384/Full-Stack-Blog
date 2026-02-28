const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  image: {
    type: String,
    required: [true, "Image is required."]
  },
  title: {
    type: String,
    required: [true, "Title is required."] 
  },
  subTitle: {
    type: String,
    required: [true, "Sub Title is required."]
  },
  description: {
    type: String,
    required: [true, "Description is required."]
  },
  category: {
    type: String,
    enum: ["Fashion and Beauty", "Travel", "Health and Fitness", "Food and Recipes", "Gaming", "Entertainment"],
    required: [true, "Category is required."]
  }
}, { timestamps: true });

const blogModel = mongoose.model("all-blogs", blogSchema);

module.exports = blogModel;
