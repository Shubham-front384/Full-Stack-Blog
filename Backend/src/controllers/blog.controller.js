const blogModel = require('../models/blog.model');
const commentModel = require('../models/comment.model');
const { ImageKit, toFile } = require('@imagekit/nodejs');

const imageKit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function handleBlogCreation(req, res) {
  try {
    const { title, subTitle, description, category } = req.body;

    if (!title || !subTitle || !description || !category) {
      return res.status(400).json({
        msg: 'All fields is required.',
      });
    }

    if (!req.file) {
      return res.status(400).json({
        msg: 'Image is required.',
      });
    }

    const uploadedImage = await imageKit.files.upload({
      file: await toFile(Buffer.from(req.file.buffer), 'file'),
      fileName: 'Test',
      folder: 'blog',
    });

    const blog = await blogModel.create({
      title,
      subTitle,
      description,
      image: uploadedImage.url,
      category,
    });

    return res.status(201).json({
      id: blog._id,
      blog,
    });
  } catch (err) {
    console.error('Blog Create Error: ', err.message);
    return res.status(500).json({
      msg: 'Internal server error.',
    });
  }
}

async function handleAllBlog(req, res) {
  try {
    const blog = await blogModel.find().lean();

    return res.status(200).json({
      msg: "Blog fetched successfully.",
      blog
    });
  } catch (err) {
    console.error("All blogs error: ", err.message);
    return res.status(500).json({
      msg: "Internal server error."
    });
  }
}

async function handleBlogOnId(req, res) {
  const { blogId } = req.params;

  if (!blogId || !mongoose.Types.ObjectId.isValid(blogId)) {
    return res.status(400).json({
      msg: "Valid blog id is required."
    });
  }

  try {
    const blog = await blogModel.findById(blogId).lean();

    if (!blog) {
      return res.status(404).json({
        msg: "Blog not found."
      });
    }

    return res.status(200).json({
      msg: "Blog fetched successfully based on id.",
      blog
    });
  } catch (error) {
    console.error("Blog based on id error: ", error.message);
    return res.status(500).json({
      msg: "Internal server error."
    });
  }
}

async function handleBlogDeleteOnId(req, res) {
  const { blogId } = req.params;

  if (!blogId || !mongoose.Types.ObjectId.isValid(blogId)) {
    return res.status(400).json({
      msg: "Valid blog id is required."
    });
  }

  try {
    const blog = await blogModel.findById(blogId);

    if (!blog) {
      return res.status(404).json({
        msg: "Blog doesn't exist."
      });
    }

    await commentModel.deleteMany({ blogId });
    await blog.deleteOne();

    return res.status(200).json({
      msg: "Blog deleted successfully."
    });
  } catch (error) {
    console.error("Blog based on id delete error: ", error.message);
    return res.status(500).json({
      msg: "Internal server error."
    });
  }
}

module.exports = {
  handleBlogCreation,
  handleAllBlog,
  handleBlogOnId,
  handleBlogDeleteOnId
};
