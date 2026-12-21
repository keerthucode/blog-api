const {Op}=require("sequelize");
const Blog=require("../models/Blog");
const Category = require("../models/Category");
exports.createBlog=async(req,res)=>{
    try{
       const { title, content, author, CategoryId } = req.body;
        const blog=await Blog.create({
            title,
            content,
            author:req.user.id,
            UserId:req.user.id,
            CategoryId:CategoryId
        });
        res.status(201).json({
            message:"Blog created succesfully",
            blog,
        });
    }catch(error){
        res.status(500).json({
            message:error.message,
        });
    }
};
exports.getAllBlogs = async (req, res) => {

    try {

        const page = parseInt(req.query.page) || 1;

        const limit = parseInt(req.query.limit) || 5;

        const offset = (page - 1) * limit;

        const { search } = req.query;

        let whereClause = {};

        if (search) {

            whereClause.title = {
                [Op.like]: `%${search}%`
               }; 

        }
        
const blogs = await Blog.findAndCountAll({

    where: whereClause,

    include: Category,

    limit,

    offset

});

        res.status(200).json({
                               
            totalBlogs: blogs.count,

            currentPage: page,

            totalPages: Math.ceil(blogs.count / limit),

            data: blogs.rows

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};
exports.getSingleBlog=async(req,res)=>{
    try{
      const blog = await Blog.findByPk(req.params.id, {

    include: Category

});
        if(!blog){
            return res.status(404).json({
                message:"Blog not found",
            });
        }
        res.status(200).json(blog);
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
    };

exports.updateBlog=async(req,res)=>{
    try{
        const blog =await Blog.findByPk(req.params.id);
        if(!blog){
            return res.status(404).json({
                message:"Blog not found",
            });
        }
        if(blog.UserId!==req.user.id){
            return res.status(403).json({
                message:"Unauthorized"
            });
        }
        await blog.update(req.body);

        res.status(200).json({
            message:"Blog updated",
            blog,
        });
    }catch(error){
        res.status(500).json({
            message:error.message,
        });
    }


    };
    exports.deleteBlog=async(req,res)=>{
        try{
            const blog=await Blog.findByPk(req.params.id);

            if(!blog){
                return res.status(404).json({
                    message:"Blog not found",
                });
            }
            if(blog.UserId !==req.user.id){
                return res.status(403).json({
                    message:"Unauthorized"
                });
            }
            await blog.destroy();

            res.status(200).json({
                message:"Blogs deleted",
            });
        }catch(error){
            res.status(500).json({
                message:error.message,
            });
        }
    };

