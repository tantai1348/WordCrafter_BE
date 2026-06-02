"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const lesson_controller_1 = require("../controllers/lesson.controller");
const router = (0, express_1.Router)();
router.route('/')
    .post(lesson_controller_1.createLesson)
    .get(lesson_controller_1.getLessons);
router.route('/:id')
    .get(lesson_controller_1.getLessonById)
    .put(lesson_controller_1.updateLesson)
    .delete(lesson_controller_1.deleteLesson);
exports.default = router;
//# sourceMappingURL=lesson.routes.js.map