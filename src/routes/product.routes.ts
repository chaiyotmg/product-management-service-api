import { Router } from 'express';
import { productController as controller } from '@/controllers';
import { validate } from '@/middlewares';
import {
  createProductSchema,
  updateProductSchema,
  getProductSchema,
  queryProductSchema,
} from '@/schemas';

const router: Router = Router();

router.get('/', validate(queryProductSchema), controller.getAllProducts);
router.get('/:id', validate(getProductSchema), controller.getProductById);
router.post('/', validate(createProductSchema), controller.createProduct);
router.put('/:id', validate(updateProductSchema), controller.updateProduct);
router.delete('/:id', validate(getProductSchema), controller.deleteProduct);

export default router;
