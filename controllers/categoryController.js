const Category = require("../models/Category");

exports.createCategory = async (req, res) => {

    try {

        const { name } = req.body;

        const category = await Category.create({
            name
        });

        res.status(201).json({
            message: "Category created successfully",
            category
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

exports.getCategories = async (req, res) => {

    try {

        const categories = await Category.findAll();

        res.status(200).json(categories);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};