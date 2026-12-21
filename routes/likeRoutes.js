const express = require("express");

const router = express.Router();

const likeController = require("../controllers/likeController");

const auth = require("../middleware/authMiddleware");

router.post(
    "/blogs/:id/like",
    auth,
    likeController.likeBlog
);

router.delete(
    "/blogs/:id/like",
    auth,
    likeController.unlikeBlog
);

router.get(
    "/blogs/:id/likes",
    likeController.getLikes
);

module.exports = router;