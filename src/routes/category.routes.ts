import { Router } from 'express';
import { categoryController as controller } from '@/controllers';
import { validate } from '@/middlewares';
import {
  createCategorySchema,
  updateCategorySchema,
  getCategorySchema,
  queryCategorySchema,
} from '@/schemas';

const router: Router = Router();

router.get('/', validate(queryCategorySchema), controller.getAllCategories);
router.get('/:id', validate(getCategorySchema), controller.getCategoryById);
router.post('/', validate(createCategorySchema), controller.createCategory);
router.put('/:id', validate(updateCategorySchema), controller.updateCategory);
router.delete('/:id', validate(getCategorySchema), controller.deleteCategory);

export default router;
