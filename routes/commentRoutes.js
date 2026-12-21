const express = require("express");
const router = express.Router();

const commentController = require("../controllers/commentController");
const auth = require("../middleware/authMiddleware");

router.post("/blogs/:id/comments", auth, commentController.addComment);

router.get("/blogs/:id/comments", commentController.getComments);

router.put("/comments/:id", auth, commentController.updateComment);

router.delete("/comments/:id", auth, commentController.deleteComment);

module.exports = router;