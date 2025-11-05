const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = {
  // Topics
  async getTopics() {
    const response = await fetch(`${API_BASE_URL}/topics`);
    if (!response.ok) throw new Error('Failed to fetch topics');
    return response.json();
  },

  async getTopic(id) {
    const response = await fetch(`${API_BASE_URL}/topics/${id}`);
    if (!response.ok) throw new Error('Failed to fetch topic');
    return response.json();
  },

  async getTopicsByCategory(category) {
    const response = await fetch(`${API_BASE_URL}/topics/category/${category}`);
    if (!response.ok) throw new Error('Failed to fetch topics by category');
    return response.json();
  },

  // Questions
  async getQuestions() {
    const response = await fetch(`${API_BASE_URL}/questions`);
    if (!response.ok) throw new Error('Failed to fetch questions');
    return response.json();
  },

  async getQuestionsByTopic(topicId) {
    const response = await fetch(`${API_BASE_URL}/questions/topic/${topicId}`);
    if (!response.ok) throw new Error('Failed to fetch questions');
    return response.json();
  },

  async getQuizQuestions(topicId, count = 10) {
    const response = await fetch(`${API_BASE_URL}/questions/quiz/${topicId}/${count}`);
    if (!response.ok) throw new Error('Failed to fetch quiz questions');
    return response.json();
  },

  // Progress
  async getUserProgress(userId) {
    const response = await fetch(`${API_BASE_URL}/progress/user/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch user progress');
    return response.json();
  },

  async getUserStats(userId) {
    const response = await fetch(`${API_BASE_URL}/progress/stats/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch user stats');
    return response.json();
  },

  async updateProgress(progressData) {
    const response = await fetch(`${API_BASE_URL}/progress`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(progressData),
    });
    if (!response.ok) throw new Error('Failed to update progress');
    return response.json();
  },

  async getTopicProgress(userId, topicId) {
    const response = await fetch(`${API_BASE_URL}/progress/user/${userId}/topic/${topicId}`);
    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error('Failed to fetch topic progress');
    }
    return response.json();
  },
};

export default api;
