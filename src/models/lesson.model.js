"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Lesson = void 0;
const mongoose_1 = require("mongoose");
const LessonSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, 'Lesson name is required'],
        trim: true,
    },
    categoryId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Category',
        required: [true, 'Category ID is required'],
    },
    order: {
        type: Number,
        default: 0,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
});
// Compound index to avoid duplicate lesson names under the same category
LessonSchema.index({ name: 1, categoryId: 1 }, { unique: true });
exports.Lesson = (0, mongoose_1.model)('Lesson', LessonSchema);
//# sourceMappingURL=lesson.model.js.map