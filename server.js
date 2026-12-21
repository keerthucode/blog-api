const app=require("./app");
const sequelize=require("./config/db");
const Category = require("./models/Category");
const commentRoutes = require("./routes/commentRoutes");
const likeRoutes = require("./routes/likeRoutes");


app.use("/api", likeRoutes);

app.use("/api", commentRoutes);

const PORT= process.env.PORT|| 5000;
require("./models")
sequelize.sync({ alter: true })
.then(()=>{
    console.log("Database Connected");

    app.listen(PORT,()=>{
        console.log(
            `Server running on port ${PORT}`
        );
    });
})
.catch((err)=>{
console.log(err);
});
