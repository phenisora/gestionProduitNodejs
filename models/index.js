import sequelize from "../config/database.js";
import User from "./user.model.js";
import Product from "./product.model.js";
import Category from "./category.model.js";

// definir les associations

Category.hasMany(Product, {foreignKey: "category_id"});
Product.belongsTo(Category, {foreignKey: "category_id"});

export  {sequelize, User, Product, Category};