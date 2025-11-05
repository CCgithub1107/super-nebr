const express = require('express');
const router = express.Router();
const Progress = require('../models/Progress');

// Get all progress for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const progress = await Progress.find({ userId: req.params.userId })
      .populate('topicId')
      .sort({ lastStudied: -1 });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get progress for a specific topic and user
router.get('/user/:userId/topic/:topicId', async (req, res) => {
  try {
    const progress = await Progress.findOne({
      userId: req.params.userId,
      topicId: req.params.topicId
    }).populate('topicId');

    if (!progress) {
      return res.status(404).json({ message: 'Progress not found' });
    }
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user statistics
router.get('/stats/:userId', async (req, res) => {
  try {
    const allProgress = await Progress.find({ userId: req.params.userId });

    const stats = {
      totalTopicsStudied: allProgress.length,
      completedTopics: allProgress.filter(p => p.completed).length,
      totalQuestionsAttempted: allProgress.reduce((sum, p) => sum + p.questionsAttempted, 0),
      totalQuestionsCorrect: allProgress.reduce((sum, p) => sum + p.questionsCorrect, 0),
      averageAccuracy: 0,
      totalQuizzesTaken: allProgress.reduce((sum, p) => sum + p.quizScores.length, 0),
    };

    if (stats.totalQuestionsAttempted > 0) {
      stats.averageAccuracy = Math.round((stats.totalQuestionsCorrect / stats.totalQuestionsAttempted) * 100);
    }

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update or create progress
router.post('/', async (req, res) => {
  try {
    let progress = await Progress.findOne({
      userId: req.body.userId,
      topicId: req.body.topicId
    });

    if (progress) {
      // Update existing progress
      if (req.body.questionsAttempted !== undefined) {
        progress.questionsAttempted += req.body.questionsAttempted;
      }
      if (req.body.questionsCorrect !== undefined) {
        progress.questionsCorrect += req.body.questionsCorrect;
      }
      if (req.body.completed !== undefined) {
        progress.completed = req.body.completed;
      }
      if (req.body.quizScore !== undefined) {
        progress.quizScores.push({
          score: req.body.quizScore.score,
          totalQuestions: req.body.quizScore.totalQuestions,
        });
      }
      progress.lastStudied = new Date();

      const updatedProgress = await progress.save();
      res.json(updatedProgress);
    } else {
      // Create new progress
      progress = new Progress({
        userId: req.body.userId,
        topicId: req.body.topicId,
        completed: req.body.completed || false,
        questionsAttempted: req.body.questionsAttempted || 0,
        questionsCorrect: req.body.questionsCorrect || 0,
        quizScores: req.body.quizScore ? [{
          score: req.body.quizScore.score,
          totalQuestions: req.body.quizScore.totalQuestions,
        }] : [],
      });

      const newProgress = await progress.save();
      res.status(201).json(newProgress);
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Reset progress for a user and topic
router.delete('/user/:userId/topic/:topicId', async (req, res) => {
  try {
    const progress = await Progress.findOne({
      userId: req.params.userId,
      topicId: req.params.topicId
    });

    if (!progress) {
      return res.status(404).json({ message: 'Progress not found' });
    }

    await progress.deleteOne();
    res.json({ message: 'Progress reset successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
