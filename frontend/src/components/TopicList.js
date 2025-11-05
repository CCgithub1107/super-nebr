import React, { useState } from 'react';
import './TopicList.css';

function TopicList({ topics, onTopicSelect, onStartQuiz }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Topics' },
    { value: 'codes', label: 'Codes & Regulations' },
    { value: 'fixtures', label: 'Fixtures' },
    { value: 'drainage', label: 'Drainage' },
    { value: 'water-supply', label: 'Water Supply' },
    { value: 'venting', label: 'Venting' },
    { value: 'gas-fitting', label: 'Gas Fitting' },
    { value: 'safety', label: 'Safety' },
    { value: 'tools', label: 'Tools' },
  ];

  const filteredTopics = selectedCategory === 'all'
    ? topics
    : topics.filter(topic => topic.category === selectedCategory);

  return (
    <div className="topic-list">
      <h2>Study Topics</h2>

      <div className="category-filter">
        {categories.map(cat => (
          <button
            key={cat.value}
            className={`filter-button ${selectedCategory === cat.value ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="topics-grid">
        {filteredTopics.length === 0 ? (
          <div className="empty-state">
            <p>No topics available yet. Check back soon!</p>
          </div>
        ) : (
          filteredTopics.map(topic => (
            <div key={topic._id} className="topic-card">
              <div className="topic-category">{topic.category}</div>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
              {topic.canadianStandard && (
                <div className="topic-standard">
                  📋 {topic.canadianStandard}
                </div>
              )}
              <div className="topic-actions">
                <button
                  className="button"
                  onClick={() => onTopicSelect(topic)}
                >
                  Study
                </button>
                <button
                  className="button button-secondary"
                  onClick={() => onStartQuiz(topic)}
                >
                  Take Quiz
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TopicList;
