const express = require('express');
const router = express.Router();
const {
  generateRoadmap,
  getUserRoadmaps,
  getRoadmapById,
  deleteRoadmap
} = require('../controllers/roadmapController');
const { roadmapValidation } = require('../middleware/validation');

/**
 * Roadmap Routes
 * Base path: /api/roadmap
 */

// GET /api/roadmap - Get all roadmaps for a user
router.get('/', getUserRoadmaps);

// POST /api/roadmap/generate - Generate new roadmap
router.post('/generate', roadmapValidation, generateRoadmap);

// GET /api/roadmap/:id - Get single roadmap by ID
router.get('/:id', getRoadmapById);

// DELETE /api/roadmap/:id - Delete a roadmap
router.delete('/:id', deleteRoadmap);

module.exports = router;
