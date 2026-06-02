import { Router } from 'express';
import categoryRoutes from './category.routes';
import lessonRoutes from './lesson.routes';
import questionRoutes from './question.routes';

const router = Router();

router.use('/categories', categoryRoutes);
router.use('/lessons', lessonRoutes);
router.use('/questions', questionRoutes);

export default router;
