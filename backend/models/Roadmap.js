const mongoose = require('mongoose');

/**
 * Roadmap Schema
 * Stores AI-generated learning roadmaps for users
 */
const roadmapSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: [true, 'User ID is required'],
    index: true
  },
  topic: {
    type: String,
    required: [true, 'Topic is required'],
    trim: true,
    maxlength: [200, 'Topic cannot exceed 200 characters']
  },
  level: {
    type: String,
    required: [true, 'Level is required'],
    enum: {
      values: ['Beginner', 'Intermediate', 'Advanced'],
      message: 'Level must be Beginner, Intermediate, or Advanced'
    }
  },
  goal: {
    type: String,
    required: [true, 'Goal is required'],
    trim: true,
    maxlength: [500, 'Goal cannot exceed 500 characters']
  },
  roadmapData: {
    type: mongoose.Schema.Types.Mixed,
    required: [true, 'Roadmap data is required']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster queries by user
roadmapSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Roadmap', roadmapSchema);
