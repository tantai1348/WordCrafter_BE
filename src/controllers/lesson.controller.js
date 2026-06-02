"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteLesson = exports.updateLesson = exports.getLessonById = exports.getLessons = exports.createLesson = void 0;
const express_1 = require("express");
const lesson_model_1 = require("../models/lesson.model");
const category_model_1 = require("../models/category.model");
const question_model_1 = require("../models/question.model");
const createLesson = async (req, res) => {
    try {
        const { name, categoryId, order, isActive } = req.body;
        if (!name || !categoryId) {
            res.status(400).json({ success: false, message: 'Name and Category ID are required' });
            return;
        }
        // Check if category exists
        const categoryExists = await category_model_1.Category.findById(categoryId);
        if (!categoryExists) {
            res.status(404).json({ success: false, message: 'Category not found' });
            return;
        }
        // Check if lesson name already exists under the same category
        const existingLesson = await lesson_model_1.Lesson.findOne({ name, categoryId });
        if (existingLesson) {
            res.status(400).json({ success: false, message: 'Lesson name already exists in this category' });
            return;
        }
        const lesson = new lesson_model_1.Lesson({ name, categoryId, order, isActive });
        await lesson.save();
        res.status(201).json({ success: true, data: lesson });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.createLesson = createLesson;
const getLessons = async (req, res) => {
    try {
        const { categoryId, activeOnly } = req.query;
        const filter = {};
        if (categoryId) {
            filter.categoryId = categoryId;
        }
        if (activeOnly === 'true') {
            filter.isActive = true;
        }
        const lessons = await lesson_model_1.Lesson.find(filter)
            .populate('categoryId', 'name')
            .sort({ order: 1, createdAt: -1 });
        res.status(200).json({ success: true, data: lessons });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getLessons = getLessons;
const getLessonById = async (req, res) => {
    try {
        const { id } = req.params;
        const lesson = await lesson_model_1.Lesson.findById(id).populate('categoryId', 'name');
        if (!lesson) {
            res.status(404).json({ success: false, message: 'Lesson not found' });
            return;
        }
        res.status(200).json({ success: true, data: lesson });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getLessonById = getLessonById;
const updateLesson = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, categoryId, order, isActive } = req.body;
        const lesson = await lesson_model_1.Lesson.findById(id);
        if (!lesson) {
            res.status(404).json({ success: false, message: 'Lesson not found' });
            return;
        }
        if (categoryId) {
            const categoryExists = await category_model_1.Category.findById(categoryId);
            if (!categoryExists) {
                res.status(404).json({ success: false, message: 'Category not found' });
                return;
            }
            lesson.categoryId = categoryId;
        }
        if (name) {
            // Check for duplicate names within the updated category
            const targetCategoryId = categoryId || lesson.categoryId;
            const existingLesson = await lesson_model_1.Lesson.findOne({
                name,
                categoryId: targetCategoryId,
                _id: { $ne: id },
            });
            if (existingLesson) {
                res.status(400).json({ success: false, message: 'Lesson name already exists in this category' });
                return;
            }
            lesson.name = name;
        }
        if (order !== undefined) {
            lesson.order = order;
        }
        if (isActive !== undefined) {
            lesson.isActive = isActive;
        }
        await lesson.save();
        res.status(200).json({ success: true, data: lesson });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.updateLesson = updateLesson;
const deleteLesson = async (req, res) => {
    try {
        const { id } = req.params;
        // Check if lesson has any associated questions
        const questionsCount = await question_model_1.Question.countDocuments({ lessonId: id });
        if (questionsCount > 0) {
            res.status(400).json({
                success: false,
                message: 'Cannot delete lesson. There are questions associated with it. Please delete the questions first or set the lesson to inactive.',
            });
            return;
        }
        const lesson = await lesson_model_1.Lesson.findByIdAndDelete(id);
        if (!lesson) {
            res.status(404).json({ success: false, message: 'Lesson not found' });
            return;
        }
        res.status(200).json({ success: true, message: 'Lesson deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.deleteLesson = deleteLesson;
//# sourceMappingURL=lesson.controller.js.map