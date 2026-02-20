const { body } = require('express-validator');

/**
 * Validation rules for roadmap generation
 * Ensures input data meets requirements before processing
 */
const roadmapValidation = [
  body('topic')
    .trim()
    .notEmpty()
    .withMessage('Topic is required')
    .isLength({ max: 200 })
    .withMessage('Topic cannot exceed 200 characters'),
  
  body('level')
    .trim()
    .notEmpty()
    .withMessage('Level is required')
    .isIn(['Beginner', 'Intermediate', 'Advanced'])
    .withMessage('Level must be Beginner, Intermediate, or Advanced'),
  
  body('goal')
    .trim()
    .notEmpty()
    .withMessage('Goal is required')
    .isLength({ max: 500 })
    .withMessage('Goal cannot exceed 500 characters'),
  
  body('userId')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('User ID cannot exceed 100 characters')
];

module.exports = {
  roadmapValidation
};
