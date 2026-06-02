"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteQuestion = exports.updateQuestion = exports.getQuestionById = exports.getQuestions = exports.createQuestion = void 0;
const express_1 = require("express");
const question_model_1 = require("../models/question.model");
const lesson_model_1 = require("../models/lesson.model");
const cloudinary_util_1 = require("../utils/cloudinary.util");
const createQuestion = async (req, res) => {
    try {
        const { lessonId, instruction, correctSentence, answers } = req.body;
        if (!lessonId || !correctSentence || !answers) {
            res.status(400).json({
                success: false,
                message: 'Lesson ID, correct sentence, and answers are required.',
            });
            return;
        }
        // Check if lesson exists
        const lessonExists = await lesson_model_1.Lesson.findById(lessonId);
        if (!lessonExists) {
            res.status(404).json({ success: false, message: 'Lesson not found' });
            return;
        }
        // Check if image file exists
        if (!req.file) {
            res.status(400).json({ success: false, message: 'Question image is required.' });
            return;
        }
        // Parse answers from JSON string (if sent as string from client)
        let parsedAnswers;
        try {
            parsedAnswers = typeof answers === 'string' ? JSON.parse(answers) : answers;
            if (!Array.isArray(parsedAnswers) || parsedAnswers.length === 0) {
                throw new Error('Answers must be a non-empty array');
            }
        }
        catch (error) {
            res.status(400).json({
                success: false,
                message: 'Invalid answers format. It must be a valid JSON array of answers.',
            });
            return;
        }
        // Upload image to Cloudinary
        let uploadResult;
        try {
            uploadResult = await (0, cloudinary_util_1.uploadToCloudinary)(req.file.buffer, 'wordcrafter/questions');
        }
        catch (uploadError) {
            res.status(500).json({
                success: false,
                message: `Failed to upload image to Cloudinary: ${uploadError.message}`,
            });
            return;
        }
        // Create question
        const question = new question_model_1.Question({
            lessonId,
            imageURL: uploadResult.secure_url,
            imagePublicId: uploadResult.public_id,
            instruction: instruction || '',
            correctSentence,
            answers: parsedAnswers,
        });
        await question.save();
        res.status(201).json({ success: true, data: question });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.createQuestion = createQuestion;
const getQuestions = async (req, res) => {
    try {
        const { lessonId } = req.query;
        const filter = lessonId ? { lessonId } : {};
        const questions = await question_model_1.Question.find(filter)
            .populate({
            path: 'lessonId',
            select: 'name categoryId',
            populate: { path: 'categoryId', select: 'name' }
        })
            .sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: questions });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getQuestions = getQuestions;
const getQuestionById = async (req, res) => {
    try {
        const { id } = req.params;
        const question = await question_model_1.Question.findById(id).populate({
            path: 'lessonId',
            select: 'name categoryId',
            populate: { path: 'categoryId', select: 'name' }
        });
        if (!question) {
            res.status(404).json({ success: false, message: 'Question not found' });
            return;
        }
        res.status(200).json({ success: true, data: question });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getQuestionById = getQuestionById;
const updateQuestion = async (req, res) => {
    try {
        const { id } = req.params;
        const { lessonId, instruction, correctSentence, answers } = req.body;
        const question = await question_model_1.Question.findById(id);
        if (!question) {
            res.status(404).json({ success: false, message: 'Question not found' });
            return;
        }
        // If updating lesson
        if (lessonId) {
            const lessonExists = await lesson_model_1.Lesson.findById(lessonId);
            if (!lessonExists) {
                res.status(404).json({ success: false, message: 'Lesson not found' });
                return;
            }
            question.lessonId = lessonId;
        }
        if (instruction !== undefined) {
            question.instruction = instruction;
        }
        if (correctSentence) {
            question.correctSentence = correctSentence;
        }
        // Parse and update answers if provided
        if (answers) {
            let parsedAnswers;
            try {
                parsedAnswers = typeof answers === 'string' ? JSON.parse(answers) : answers;
                if (!Array.isArray(parsedAnswers) || parsedAnswers.length === 0) {
                    throw new Error('Answers must be a non-empty array');
                }
            }
            catch (error) {
                res.status(400).json({
                    success: false,
                    message: 'Invalid answers format. It must be a valid JSON array of answers.',
                });
                return;
            }
            question.answers = parsedAnswers;
        }
        // Handle new image upload if present
        if (req.file) {
            // 1. Upload new image
            let uploadResult;
            try {
                uploadResult = await (0, cloudinary_util_1.uploadToCloudinary)(req.file.buffer, 'wordcrafter/questions');
            }
            catch (uploadError) {
                res.status(500).json({
                    success: false,
                    message: `Failed to upload new image to Cloudinary: ${uploadError.message}`,
                });
                return;
            }
            // 2. Delete old image from Cloudinary (if publicId exists)
            if (question.imagePublicId) {
                try {
                    await (0, cloudinary_util_1.deleteFromCloudinary)(question.imagePublicId);
                }
                catch (deleteError) {
                    console.error(`Failed to delete old image ${question.imagePublicId} from Cloudinary:`, deleteError);
                    // Non-blocking, continue updating
                }
            }
            // 3. Update paths
            question.imageURL = uploadResult.secure_url;
            question.imagePublicId = uploadResult.public_id;
        }
        await question.save();
        res.status(200).json({ success: true, data: question });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.updateQuestion = updateQuestion;
const deleteQuestion = async (req, res) => {
    try {
        const { id } = req.params;
        const question = await question_model_1.Question.findById(id);
        if (!question) {
            res.status(404).json({ success: false, message: 'Question not found' });
            return;
        }
        // Delete image from Cloudinary if publicId exists
        if (question.imagePublicId) {
            try {
                await (0, cloudinary_util_1.deleteFromCloudinary)(question.imagePublicId);
            }
            catch (deleteError) {
                console.error(`Failed to delete image ${question.imagePublicId} from Cloudinary on question deletion:`, deleteError);
                // Non-blocking, delete database record anyway
            }
        }
        await question_model_1.Question.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: 'Question and associated image deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.deleteQuestion = deleteQuestion;
//# sourceMappingURL=question.controller.js.map