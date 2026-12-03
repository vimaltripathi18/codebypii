import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  createProject,
  deleteProject,
  getAllProjects,
  getProjectBySlug,
  updateProject,
} from '../controllers/project.controller';
import { requireAdmin } from '../middleware/adminAuth';
import { validate } from '../middleware/validate';

const router = Router();

const projectValidation = [
  body('slug').isString().trim().matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).withMessage('Enter a valid URL slug'),
  body('name').isString().trim().isLength({ min: 1, max: 100 }),
  body('category').isString().trim().isLength({ min: 1, max: 100 }),
  body('shortDescription').isString().trim().isLength({ min: 1, max: 300 }),
  body('description').isString().trim().isLength({ min: 1, max: 3000 }),
  body('challenge').isString().trim().isLength({ min: 1, max: 2000 }),
  body('solution').isString().trim().isLength({ min: 1, max: 2000 }),
  body('technologies').isArray(),
  body('technologies.*').isString().trim().notEmpty(),
  body('disciplines').isArray({ min: 1 }),
  body('disciplines.*').isIn(['Design', 'Development']),
  body('showcaseDisciplines').optional().isArray(),
  body('showcaseDisciplines.*').optional().isIn(['Design', 'Development']),
  body('image').isString().trim().notEmpty(),
  body('images').optional().isArray(),
  body('images.*').optional().isString().trim().notEmpty(),
  body('projectUrl').optional({ checkFalsy: true }).isURL({ protocols: ['http', 'https'], require_protocol: true }),
  body('featured').isBoolean().toBoolean(),
  body('order').isInt().toInt(),
];

router.get('/', getAllProjects);
router.get('/:slug', getProjectBySlug);
router.post('/', requireAdmin, projectValidation, validate, createProject);
router.put(
  '/:slug',
  requireAdmin,
  param('slug').isString().notEmpty(),
  projectValidation,
  validate,
  updateProject,
);
router.delete('/:slug', requireAdmin, param('slug').isString().notEmpty(), validate, deleteProject);

export default router;
