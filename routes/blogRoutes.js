const express=require("express");
const router=express.Router();
const authMiddleware=require("../middleware/authMiddleware");
const{
    createBlog,
    getAllBlogs,
    getSingleBlog,
    updateBlog,
    deleteBlog,
}=require("../controllers/BlogController");

router.post("/",authMiddleware,createBlog);
router.get("/",getAllBlogs);
router.get("/:id",getSingleBlog);
router.put("/:id",authMiddleware,updateBlog);
router.delete("/:id",authMiddleware,deleteBlog);
module.exports=router;