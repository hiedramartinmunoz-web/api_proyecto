import { Router } from 'express';
import validate from '../middlewares/validate.middleware.js';

import {
  createTaskSchema,
  updateTaskSchema,
} from '../validators/task.validator.js';

import {
  getAll,
  create,
  update,
  remove,
} from '../controllers/tasks.controller.js';

const router = Router();

router.get('/', getAll);
router.post('/', validate(createTaskSchema), create);
router.patch('/:id', validate(updateTaskSchema), update);
router.delete('/:id', remove);

export default router;