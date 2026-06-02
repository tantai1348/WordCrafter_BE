import { Router } from 'express';
import {
  createQuestion,
  getQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
} from '../controllers/question.controller';
import { upload } from '../middlewares/upload.middleware';

const router = Router();

router.route('/')
  .post(upload.single('image'), createQuestion)
  .get(getQuestions);

router.route('/:id')
  .get(getQuestionById)
  .put(upload.single('image'), updateQuestion)
  .delete(deleteQuestion);

export default router;
