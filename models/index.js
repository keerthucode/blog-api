const User=require("./User");
const Blog=require("./Blog");
const Category = require("./Category");
const Comment = require("./Comment");
const Like = require("./Like");
  
User.hasMany(Blog);
Blog.belongsTo(User);

Category.hasMany(Blog);
Blog.belongsTo(Category);

User.hasMany(Comment);
Comment.belongsTo(User);

Blog.hasMany(Comment);
Comment.belongsTo(Blog);

User.belongsToMany(Blog, {
    through: Like
});

Blog.belongsToMany(User, {
    through: Like
});
module.exports = {
    User,
    Blog,
    Category,
    Comment,
    Like
};