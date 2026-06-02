"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const question_controller_1 = require("../controllers/question.controller");
const upload_middleware_1 = require("../middlewares/upload.middleware");
const router = (0, express_1.Router)();
router.route('/')
    .post(upload_middleware_1.upload.single('image'), question_controller_1.createQuestion)
    .get(question_controller_1.getQuestions);
router.route('/:id')
    .get(question_controller_1.getQuestionById)
    .put(upload_middleware_1.upload.single('image'), question_controller_1.updateQuestion)
    .delete(question_controller_1.deleteQuestion);
exports.default = router;
//# sourceMappingURL=question.routes.js.map