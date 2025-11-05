const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  topicId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Topic',
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
  questionsAttempted: {
    type: Number,
    default: 0,
  },
  questionsCorrect: {
    type: Number,
    default: 0,
  },
  lastStudied: {
    type: Date,
    default: Date.now,
  },
  quizScores: [{
    score: Number,
    totalQuestions: Number,
    date: {
      type: Date,
      default: Date.now,
    },
  }],
});

// Compound index for efficient querying
progressSchema.index({ userId: 1, topicId: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
