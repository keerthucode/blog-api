const {DataTypes}=require("sequelize");
const sequelize=require("../config/db");
const Category = require("./Category");

const Blog = sequelize.define("Blog",{
    title:{
        type:DataTypes.STRING,
        allowNull:false,

    },
    content:{
        type:DataTypes.TEXT,
        allowNull:false,
    },
    author:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    CategoryId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});
Category.hasMany(Blog, {
    foreignKey: "CategoryId"
});

Blog.belongsTo(Category, {
    foreignKey: "CategoryId"
});
  


module.exports=Blog;