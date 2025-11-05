import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import api from '../services/api';

function Dashboard({ userId, onNavigateToTopics }) {
  const [stats, setStats] = useState(null);
  const [recentProgress, setRecentProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [userId]);

  const loadDashboardData = async () => {
    try {
      const [statsData, progressData] = await Promise.all([
        api.getUserStats(userId),
        api.getUserProgress(userId),
      ]);
      setStats(statsData);
      setRecentProgress(progressData.slice(0, 5));
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <h2>Your Learning Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-value">{stats?.totalTopicsStudied || 0}</div>
          <div className="stat-label">Topics Studied</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">{stats?.completedTopics || 0}</div>
          <div className="stat-label">Topics Completed</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-value">{stats?.totalQuestionsAttempted || 0}</div>
          <div className="stat-label">Questions Attempted</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-value">{stats?.averageAccuracy || 0}%</div>
          <div className="stat-label">Average Accuracy</div>
        </div>
      </div>

      <div className="card">
        <h3>Recent Activity</h3>
        {recentProgress.length === 0 ? (
          <div className="empty-state">
            <p>You haven't started studying yet!</p>
            <button className="button" onClick={onNavigateToTopics}>
              Start Learning
            </button>
          </div>
        ) : (
          <div className="progress-list">
            {recentProgress.map((progress) => (
              <div key={progress._id} className="progress-item">
                <div className="progress-info">
                  <h4>{progress.topicId?.title || 'Unknown Topic'}</h4>
                  <p>
                    {progress.questionsCorrect} / {progress.questionsAttempted} correct
                    {progress.questionsAttempted > 0 && (
                      <span className="accuracy">
                        {' '}({Math.round((progress.questionsCorrect / progress.questionsAttempted) * 100)}%)
                      </span>
                    )}
                  </p>
                  <p className="last-studied">
                    Last studied: {new Date(progress.lastStudied).toLocaleDateString()}
                  </p>
                </div>
                {progress.completed && (
                  <div className="completed-badge">Completed</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h3>About Canadian Plumbing Standards</h3>
        <p>
          This app covers essential plumbing topics based on Canadian plumbing codes and standards,
          including the National Plumbing Code of Canada (NPC). Master the fundamentals of:
        </p>
        <ul>
          <li>Plumbing codes and regulations</li>
          <li>Fixture installation and maintenance</li>
          <li>Drainage, waste, and vent (DWV) systems</li>
          <li>Water supply systems</li>
          <li>Gas fitting and safety</li>
          <li>Tools and best practices</li>
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
