"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const category_controller_1 = require("../controllers/category.controller");
const router = (0, express_1.Router)();
router.route('/')
    .post(category_controller_1.createCategory)
    .get(category_controller_1.getCategories);
router.route('/:id')
    .get(category_controller_1.getCategoryById)
    .put(category_controller_1.updateCategory)
    .delete(category_controller_1.deleteCategory);
exports.default = router;
//# sourceMappingURL=category.routes.js.map