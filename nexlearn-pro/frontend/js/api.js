// API Configuration
const API_BASE_URL = window.location.origin + '/api';

// API Service Class
class ApiService {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  getToken() {
    return this.token || localStorage.getItem('token');
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };

    // Add auth token if available
    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Courses API
  async getCourses(filters = {}) {
    const params = new URLSearchParams(filters).toString();
    return this.request(`/courses${params ? '?' + params : ''}`);
  }

  async getCourse(id) {
    return this.request(`/courses/${id}`);
  }

  async createCourse(courseData) {
    return this.request('/courses', {
      method: 'POST',
      body: JSON.stringify(courseData)
    });
  }

  async updateCourse(id, courseData) {
    return this.request(`/courses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(courseData)
    });
  }

  async deleteCourse(id) {
    return this.request(`/courses/${id}`, {
      method: 'DELETE'
    });
  }

  // Users API
  async login(email, password) {
    const response = await this.request('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    
    if (response.success) {
      this.setToken(response.token);
    }
    
    return response;
  }

  async register(email, password, name) {
    const response = await this.request('/users/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name })
    });
    
    if (response.success) {
      this.setToken(response.token);
    }
    
    return response;
  }

  async getProfile() {
    return this.request('/users/profile');
  }

  // YouTube API
  async getPlaylistVideos(playlistId) {
    return this.request(`/youtube/playlist?playlistId=${playlistId}`);
  }

  async searchYouTube(query) {
    return this.request(`/youtube/search?q=${encodeURIComponent(query)}`);
  }

  // Admin API
  async getAllUsers() {
    return this.request('/admin/users');
  }

  async updateUserSubscription(userId, subscription) {
    return this.request(`/admin/users/${userId}/subscription`, {
      method: 'PUT',
      body: JSON.stringify({ subscription })
    });
  }

  async deleteUser(userId) {
    return this.request(`/admin/users/${userId}`, {
      method: 'DELETE'
    });
  }

  // AI API
  async chatWithAI(message, context = {}) {
    return this.request('/ai/chat', {
      method: 'POST',
      body: JSON.stringify({
        message,
        videoTitle: context.videoTitle,
        track: context.track,
        level: context.level
      })
    });
  }

  async getRecommendations(currentTrack, completedCourses, level) {
    return this.request('/ai/recommend', {
      method: 'POST',
      body: JSON.stringify({ currentTrack, completedCourses, level })
    });
  }

  // Progress API
  async updateProgress(courseId, videoId, completed) {
    return this.request('/progress/progress', {
      method: 'POST',
      body: JSON.stringify({ courseId, videoId, completed })
    });
  }

  async getProgress(courseId) {
    if (courseId) {
      return this.request(`/progress/progress/course/${courseId}`);
    } else {
      return this.request('/progress/progress/all');
    }
  }

  async updateStreak() {
    return this.request('/progress/streak', {
      method: 'POST'
    });
  }
}

// Create global instance
const api = new ApiService();
