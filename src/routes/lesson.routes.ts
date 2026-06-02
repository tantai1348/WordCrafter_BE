import { Router } from 'express';
import {
  createLesson,
  getLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
} from '../controllers/lesson.controller';

const router = Router();

router.route('/')
  .post(createLesson)
  .get(getLessons);

router.route('/:id')
  .get(getLessonById)
  .put(updateLesson)
  .delete(deleteLesson);

export default router;
