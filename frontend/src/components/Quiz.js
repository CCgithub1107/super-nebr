import React, { useState, useEffect } from 'react';
import './Quiz.css';
import api from '../services/api';

function Quiz({ topic, userId, onComplete, onBack }) {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuestions();
  }, [topic]);

  const loadQuestions = async () => {
    try {
      const questionsData = await api.getQuestionsByTopic(topic._id);
      if (questionsData.length === 0) {
        alert('No questions available for this topic yet.');
        onBack();
        return;
      }
      // Shuffle and take up to 10 questions
      const shuffled = questionsData.sort(() => Math.random() - 0.5).slice(0, 10);
      setQuestions(shuffled);
    } catch (error) {
      console.error('Error loading questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answerIndex) => {
    if (showExplanation) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) {
      alert('Please select an answer');
      return;
    }

    const isCorrect = selectedAnswer === questions[currentQuestionIndex].correctAnswer;
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
    }
    setShowExplanation(true);
  };

  const handleNextQuestion = async () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      // Quiz complete
      const finalScore = correctAnswers + (selectedAnswer === questions[currentQuestionIndex].correctAnswer ? 1 : 0);
      setScore(finalScore);
      setQuizComplete(true);

      // Update progress
      try {
        await api.updateProgress({
          userId,
          topicId: topic._id,
          questionsAttempted: questions.length,
          questionsCorrect: finalScore,
          quizScore: {
            score: finalScore,
            totalQuestions: questions.length,
          },
        });
      } catch (error) {
        console.error('Error updating progress:', error);
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading quiz...</div>;
  }

  if (quizComplete) {
    const percentage = Math.round((score / questions.length) * 100);
    let message = '';
    let messageClass = '';

    if (percentage >= 90) {
      message = 'Excellent work! You have mastered this topic!';
      messageClass = 'excellent';
    } else if (percentage >= 70) {
      message = 'Great job! You have a good understanding of this topic.';
      messageClass = 'good';
    } else if (percentage >= 50) {
      message = 'Good effort! Review the material and try again.';
      messageClass = 'fair';
    } else {
      message = 'Keep studying! This topic needs more practice.';
      messageClass = 'needs-work';
    }

    return (
      <div className="quiz-complete">
        <div className="card">
          <h2>Quiz Complete!</h2>
          <div className={`score-display ${messageClass}`}>
            <div className="score-number">{percentage}%</div>
            <div className="score-fraction">
              {score} / {questions.length} correct
            </div>
          </div>
          <p className={`message ${messageClass}`}>{message}</p>
          <div className="action-buttons">
            <button className="button button-secondary" onClick={onBack}>
              Back to Topic
            </button>
            <button className="button" onClick={onComplete}>
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="quiz">
      <button className="back-button" onClick={onBack}>
        ← Back
      </button>

      <div className="card">
        <div className="quiz-header">
          <h2>{topic.title} - Quiz</h2>
          <div className="quiz-progress">
            Question {currentQuestionIndex + 1} of {questions.length}
          </div>
        </div>

        <div className="question-container">
          <h3 className="question">{currentQuestion.question}</h3>

          <div className="options">
            {currentQuestion.options.map((option, index) => (
              <div
                key={index}
                className={`option ${selectedAnswer === index ? 'selected' : ''} ${
                  showExplanation
                    ? index === currentQuestion.correctAnswer
                      ? 'correct'
                      : selectedAnswer === index
                      ? 'incorrect'
                      : ''
                    : ''
                }`}
                onClick={() => handleAnswerSelect(index)}
              >
                <div className="option-letter">
                  {String.fromCharCode(65 + index)}
                </div>
                <div className="option-text">{option}</div>
              </div>
            ))}
          </div>

          {showExplanation && (
            <div className="explanation">
              <h4>Explanation:</h4>
              <p>{currentQuestion.explanation}</p>
              {currentQuestion.codeReference && (
                <p className="code-reference">
                  <strong>Code Reference:</strong> {currentQuestion.codeReference}
                </p>
              )}
            </div>
          )}

          <div className="quiz-actions">
            {!showExplanation ? (
              <button className="button" onClick={handleSubmitAnswer}>
                Submit Answer
              </button>
            ) : (
              <button className="button" onClick={handleNextQuestion}>
                {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Quiz;
