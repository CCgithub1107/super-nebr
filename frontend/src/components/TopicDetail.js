import React, { useState, useEffect } from 'react';
import './TopicDetail.css';
import api from '../services/api';

function TopicDetail({ topic, userId, onBack, onStartQuiz }) {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProgress();
  }, [topic, userId]);

  const loadProgress = async () => {
    try {
      const progressData = await api.getTopicProgress(userId, topic._id);
      setProgress(progressData);
    } catch (error) {
      console.error('Error loading progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkComplete = async () => {
    try {
      await api.updateProgress({
        userId,
        topicId: topic._id,
        completed: true,
      });
      await loadProgress();
    } catch (error) {
      console.error('Error updating progress:', error);
    }
  };

  return (
    <div className="topic-detail">
      <button className="back-button" onClick={onBack}>
        ← Back to Topics
      </button>

      <div className="card">
        <div className="topic-header">
          <div>
            <div className="topic-category">{topic.category}</div>
            <h2>{topic.title}</h2>
            <p className="topic-description">{topic.description}</p>
          </div>
          {progress?.completed && (
            <div className="completed-badge">✓ Completed</div>
          )}
        </div>

        {topic.canadianStandard && (
          <div className="standard-info">
            <strong>Canadian Standard:</strong> {topic.canadianStandard}
          </div>
        )}

        {topic.province && topic.province !== 'All Provinces' && (
          <div className="province-info">
            <strong>Province:</strong> {topic.province}
          </div>
        )}

        <div className="topic-content">
          {topic.content.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {progress && (
          <div className="progress-info">
            <h3>Your Progress</h3>
            <div className="progress-stats">
              <div className="progress-stat">
                <span className="stat-label">Questions Attempted:</span>
                <span className="stat-value">{progress.questionsAttempted}</span>
              </div>
              <div className="progress-stat">
                <span className="stat-label">Correct Answers:</span>
                <span className="stat-value">{progress.questionsCorrect}</span>
              </div>
              {progress.questionsAttempted > 0 && (
                <div className="progress-stat">
                  <span className="stat-label">Accuracy:</span>
                  <span className="stat-value">
                    {Math.round((progress.questionsCorrect / progress.questionsAttempted) * 100)}%
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="action-buttons">
          <button className="button button-secondary" onClick={handleMarkComplete}>
            Mark as Complete
          </button>
          <button className="button" onClick={onStartQuiz}>
            Take Practice Quiz
          </button>
        </div>
      </div>
    </div>
  );
}

export default TopicDetail;
