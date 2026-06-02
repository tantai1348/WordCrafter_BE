"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnswerSchema = exports.Question = void 0;
const mongoose_1 = require("mongoose");
const AnswerSchema = new mongoose_1.Schema({
    content: {
        type: String,
        required: [true, 'Answer content is required'],
        trim: true,
    },
    order: {
        type: Number,
        required: [true, 'Answer order is required'],
    },
    isDistractor: {
        type: Boolean,
        default: false,
    },
});
exports.AnswerSchema = AnswerSchema;
const QuestionSchema = new mongoose_1.Schema({
    lessonId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Lesson',
        required: [true, 'Lesson ID is required'],
    },
    imageURL: {
        type: String,
        required: [true, 'Image URL is required'],
    },
    imagePublicId: {
        type: String,
    },
    instruction: {
        type: String,
        default: '',
    },
    correctSentence: {
        type: String,
        required: [true, 'Correct sentence is required'],
        trim: true,
    },
    answers: {
        type: [AnswerSchema],
        validate: {
            validator: function (val) {
                return val && val.length > 0;
            },
            message: 'A question must have at least one answer word.',
        },
    },
}, {
    timestamps: true,
});
exports.Question = (0, mongoose_1.model)('Question', QuestionSchema);
//# sourceMappingURL=question.model.js.map