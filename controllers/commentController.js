const { Comment, Blog, User } = require("../models");

exports.addComment = async (req, res) => {
  try {
    const { comment } = req.body;
    const { id } = req.params;

    const blog = await Blog.findByPk(id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    const newComment = await Comment.create({
      comment,
      BlogId: id,
      UserId: req.user.id,
    });

    res.status(201).json({
      message: "Comment added successfully",
      newComment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
exports.getComments = async (req, res) => {
  try {
    const { id } = req.params;

    const comments = await Comment.findAll({
      where: {
        BlogId: id,
      },
      include: [
        {
          model: User,
          attributes: ["id", "name"],
        },
      ],
    });

    res.json(comments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
exports.updateComment = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    if (comment.UserId !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    comment.comment = req.body.comment;

    await comment.save();

    res.json({
      message: "Comment updated",
      comment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    if (comment.UserId !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    await comment.destroy();

    res.json({
      message: "Comment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};