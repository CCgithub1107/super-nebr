import React, { useState, useEffect } from 'react';
import './App.css';
import TopicList from './components/TopicList';
import TopicDetail from './components/TopicDetail';
import Quiz from './components/Quiz';
import Dashboard from './components/Dashboard';
import api from './services/api';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [topics, setTopics] = useState([]);
  const [userId] = useState('user-' + Date.now()); // Simple user ID for demo

  useEffect(() => {
    loadTopics();
  }, []);

  const loadTopics = async () => {
    try {
      const data = await api.getTopics();
      setTopics(data);
    } catch (error) {
      console.error('Error loading topics:', error);
    }
  };

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setCurrentView('topic-detail');
  };

  const handleStartQuiz = (topic) => {
    setSelectedTopic(topic);
    setCurrentView('quiz');
  };

  const handleBackToTopics = () => {
    setCurrentView('topics');
    setSelectedTopic(null);
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedTopic(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🔧 Canadian Plumbing Study App</h1>
        <nav>
          <button
            onClick={() => setCurrentView('dashboard')}
            className={currentView === 'dashboard' ? 'active' : ''}
          >
            Dashboard
          </button>
          <button
            onClick={() => setCurrentView('topics')}
            className={currentView === 'topics' || currentView === 'topic-detail' ? 'active' : ''}
          >
            Study Topics
          </button>
        </nav>
      </header>

      <main className="App-main">
        {currentView === 'dashboard' && (
          <Dashboard
            userId={userId}
            onNavigateToTopics={() => setCurrentView('topics')}
          />
        )}

        {currentView === 'topics' && (
          <TopicList
            topics={topics}
            onTopicSelect={handleTopicSelect}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {currentView === 'topic-detail' && selectedTopic && (
          <TopicDetail
            topic={selectedTopic}
            userId={userId}
            onBack={handleBackToTopics}
            onStartQuiz={() => setCurrentView('quiz')}
          />
        )}

        {currentView === 'quiz' && selectedTopic && (
          <Quiz
            topic={selectedTopic}
            userId={userId}
            onComplete={handleBackToDashboard}
            onBack={() => setCurrentView('topic-detail')}
          />
        )}
      </main>

      <footer className="App-footer">
        <p>Study materials based on Canadian plumbing codes and standards</p>
      </footer>
    </div>
  );
}

export default App;
