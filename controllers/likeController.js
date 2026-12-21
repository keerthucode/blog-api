const { Like, Blog } = require("../models");

exports.likeBlog = async (req, res) => {
    try {

        const blogId = req.params.id;
        const userId = req.user.id;

        const blog = await Blog.findByPk(blogId);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        const alreadyLiked = await Like.findOne({
            where: {
                UserId: userId,
                BlogId: blogId
            }
        });

        if (alreadyLiked) {
            return res.status(400).json({
                message: "Blog already liked"
            });
        }

        const like = await Like.create({
            UserId: userId,
            BlogId: blogId
        });

        res.status(201).json({
            message: "Blog liked successfully",
            like
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
exports.unlikeBlog = async (req, res) => {

    try {

        const blogId = req.params.id;
        const userId = req.user.id;

        const like = await Like.findOne({
            where: {
                UserId: userId,
                BlogId: blogId
            }
        });

        if (!like) {
            return res.status(404).json({
                message: "Like not found"
            });
        }

        await like.destroy();

        res.json({
            message: "Like removed successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
exports.getLikes = async (req, res) => {

    try {

        const blogId = req.params.id;

        const totalLikes = await Like.count({
            where: {
                BlogId: blogId
            }
        });

        res.json({
            totalLikes
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};