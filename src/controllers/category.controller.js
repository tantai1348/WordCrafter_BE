"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCategory = exports.updateCategory = exports.getCategoryById = exports.getCategories = exports.createCategory = void 0;
const express_1 = require("express");
const category_model_1 = require("../models/category.model");
const lesson_model_1 = require("../models/lesson.model");
const createCategory = async (req, res) => {
    try {
        const { name, isActive } = req.body;
        if (!name) {
            res.status(400).json({ success: false, message: 'Category name is required' });
            return;
        }
        const existingCategory = await category_model_1.Category.findOne({ name });
        if (existingCategory) {
            res.status(400).json({ success: false, message: 'Category name already exists' });
            return;
        }
        const category = new category_model_1.Category({ name, isActive });
        await category.save();
        res.status(201).json({ success: true, data: category });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.createCategory = createCategory;
const getCategories = async (req, res) => {
    try {
        const { activeOnly } = req.query;
        const filter = activeOnly === 'true' ? { isActive: true } : {};
        const categories = await category_model_1.Category.find(filter).sort({ name: 1 });
        res.status(200).json({ success: true, data: categories });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getCategories = getCategories;
const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await category_model_1.Category.findById(id);
        if (!category) {
            res.status(404).json({ success: false, message: 'Category not found' });
            return;
        }
        res.status(200).json({ success: true, data: category });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getCategoryById = getCategoryById;
const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, isActive } = req.body;
        const category = await category_model_1.Category.findById(id);
        if (!category) {
            res.status(404).json({ success: false, message: 'Category not found' });
            return;
        }
        if (name) {
            const existingCategory = await category_model_1.Category.findOne({ name, _id: { $ne: id } });
            if (existingCategory) {
                res.status(400).json({ success: false, message: 'Category name already exists' });
                return;
            }
            category.name = name;
        }
        if (isActive !== undefined) {
            category.isActive = isActive;
        }
        await category.save();
        res.status(200).json({ success: true, data: category });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.updateCategory = updateCategory;
const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        // Check if category has any associated lessons
        const lessonsCount = await lesson_model_1.Lesson.countDocuments({ categoryId: id });
        if (lessonsCount > 0) {
            res.status(400).json({
                success: false,
                message: 'Cannot delete category. There are lessons associated with it. Please delete the lessons first or set the category to inactive.',
            });
            return;
        }
        const category = await category_model_1.Category.findByIdAndDelete(id);
        if (!category) {
            res.status(404).json({ success: false, message: 'Category not found' });
            return;
        }
        res.status(200).json({ success: true, message: 'Category deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.deleteCategory = deleteCategory;
//# sourceMappingURL=category.controller.js.map