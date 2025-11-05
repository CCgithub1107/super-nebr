const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

// Get all questions
router.get('/', async (req, res) => {
  try {
    const questions = await Question.find().populate('topicId');
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get questions by topic
router.get('/topic/:topicId', async (req, res) => {
  try {
    const questions = await Question.find({ topicId: req.params.topicId });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get random quiz questions
router.get('/quiz/:topicId/:count', async (req, res) => {
  try {
    const count = parseInt(req.params.count) || 10;
    const questions = await Question.aggregate([
      { $match: { topicId: require('mongoose').Types.ObjectId(req.params.topicId) } },
      { $sample: { size: count } }
    ]);
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single question
router.get('/:id', async (req, res) => {
  try {
    const question = await Question.findById(req.params.id).populate('topicId');
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    res.json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new question
router.post('/', async (req, res) => {
  const question = new Question({
    topicId: req.body.topicId,
    question: req.body.question,
    options: req.body.options,
    correctAnswer: req.body.correctAnswer,
    explanation: req.body.explanation,
    difficulty: req.body.difficulty,
    codeReference: req.body.codeReference,
  });

  try {
    const newQuestion = await question.save();
    res.status(201).json(newQuestion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update question
router.patch('/:id', async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    Object.keys(req.body).forEach(key => {
      question[key] = req.body[key];
    });

    const updatedQuestion = await question.save();
    res.json(updatedQuestion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete question
router.delete('/:id', async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    await question.deleteOne();
    res.json({ message: 'Question deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
