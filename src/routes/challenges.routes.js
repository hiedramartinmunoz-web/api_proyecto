import { Router } from 'express';
import validate from '../middlewares/validate.middleware.js';

import {
  completeChallengeSchema,
} from '../validators/challenge.validator.js';

import {
  getAllChallenges,
  getMyChallenges,
  getChallengeById,
  completeChallenge,
} from '../controllers/challenges.controller.js';

const router = Router();

router.get('/', getAllChallenges);
router.get('/mine', getMyChallenges);
router.get('/:id', getChallengeById);

router.post(
  '/:id/complete',
  validate(completeChallengeSchema),
  completeChallenge
);

export default router;