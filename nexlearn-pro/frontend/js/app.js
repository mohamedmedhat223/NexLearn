// Main Application Class
class App {
  constructor() {
    this.currentRoute = 'home';
    this.currentCourse = null;
    this.currentTrack = null;
    this.aiContext = {};
    
    this.init();
  }

  init() {
    // Setup navbar scroll effect
    window.addEventListener('scroll', () => {
      const navbar = document.getElementById('navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
      if (e.state?.route) {
        this.render(e.state.route, e.state.params);
      }
    });

    // Initial render
    this.navigate('home');
  }

  // Navigation
  navigate(route, params = null) {
    history.pushState({ route, params }, '', `#/${route}${params ? '/' + params : ''}`);
    this.render(route, params);
  }

  async render(route, params = null) {
    const main = document.getElementById('mainContent');
    ui.showLoading();

    try {
      switch (route) {
        case 'home':
          await this.renderHome(main);
          break;
        case 'tracks':
          await this.renderTracks(main);
          break;
        case 'track':
          await this.renderTrack(main, params);
          break;
        case 'courses':
          await this.renderCourses(main);
          break;
        case 'course':
          await this.renderCourse(main, params);
          break;
        case 'admin':
          await this.renderAdmin(main);
          break;
        default:
          await this.renderHome(main);
      }

      this.currentRoute = route;
    } catch (error) {
      console.error('Render error:', error);
      main.innerHTML = `
        <div class="section text-center">
          <h2>Error loading page</h2>
          <p class="text-muted">${error.message}</p>
          <button class="btn btn-primary mt-2" onclick="app.navigate('home')">Go Home</button>
        </div>
      `;
    } finally {
      ui.hideLoading();
    }
  }

  // Render Home Page
  async renderHome(container) {
    try {
      const response = await api.getCourses();
      const courses = response.courses || [];

      // Group courses by track
      const tracks = {};
      courses.forEach(course => {
        if (!tracks[course.track]) {
          tracks[course.track] = [];
        }
        tracks[course.track].push(course);
      });

      let html = `
        <section class="hero">
          <div class="hero-content">
            <h1>Welcome to NexLearn Pro</h1>
            <p>AI-Powered Learning Platform with YouTube Playlists</p>
            <div class="hero-buttons">
              <button class="btn btn-primary btn-large" onclick="app.navigate('tracks')">Browse Tracks</button>
              <button class="btn btn-outline btn-large" onclick="app.navigate('courses')">All Courses</button>
            </div>
          </div>
        </section>

        <div class="section">
          <h2 class="section-title">Featured Tracks</h2>
          <p class="section-subtitle">Choose your learning path</p>
          <div class="tracks-grid mt-2">
            ${this.renderTrackCards()}
          </div>
        </div>
      `;

      // Add course rows for each track
      Object.entries(tracks).forEach(([trackName, trackCourses]) => {
        html += `
          <div class="section">
            <div class="section-header">
              <div>
                <h2 class="section-title">${trackName}</h2>
                <p class="section-subtitle">${trackCourses.length} courses available</p>
              </div>
              <button class="btn btn-outline" onclick="app.navigate('track', '${trackName}')">View All</button>
            </div>
            <div class="courses-scroll-container">
              ${trackCourses.map(course => ui.createCourseCard(course)).join('')}
            </div>
          </div>
        `;
      });

      container.innerHTML = html;
    } catch (error) {
      throw error;
    }
  }

  renderTrackCards() {
    const tracks = [
      { name: 'Programming', description: 'Learn coding fundamentals and advanced concepts', courses: 'Multiple', level: 'All' },
      { name: 'Web Development', description: 'Build modern websites and web applications', courses: 'Multiple', level: 'All' },
      { name: 'Cyber Security', description: 'Protect systems and learn ethical hacking', courses: 'Multiple', level: 'All' },
      { name: 'AI & Machine Learning', description: 'Master artificial intelligence and ML', courses: 'Multiple', level: 'All' },
      { name: 'Networking', description: 'Understand networks and infrastructure', courses: 'Multiple', level: 'All' }
    ];

    return tracks.map(track => ui.createTrackCard(track)).join('');
  }

  // Render Tracks Page
  async renderTracks(container) {
    container.innerHTML = `
      <div class="section">
        <h2 class="section-title">Learning Tracks</h2>
        <p class="section-subtitle">Explore our curated learning paths</p>
        <div class="tracks-grid mt-3">
          ${this.renderTrackCards()}
        </div>
      </div>
    `;
  }

  // Render Single Track Page
  async renderTrack(container, trackName) {
    try {
      const response = await api.getCourses({ track: trackName });
      const courses = response.courses || [];

      container.innerHTML = `
        <div class="section">
          <button class="btn btn-outline mb-2" onclick="app.navigate('tracks')">← Back to Tracks</button>
          <h2 class="section-title">${trackName}</h2>
          <p class="section-subtitle">${courses.length} courses available</p>
          
          ${courses.length === 0 
            ? '<p class="text-muted mt-3">No courses available in this track yet.</p>'
            : `<div class="tracks-grid mt-3">
                 ${courses.map(course => `
                   <div class="course-card" style="flex: none;" onclick="app.navigateToCourse('${course.id}')">
                     <img src="${course.thumbnail}" alt="${course.title}" class="course-thumbnail">
                     <div class="course-info">
                       <h3 class="course-title">${course.title}</h3>
                       <div class="course-meta">
                         <span class="course-tag ${course.level.toLowerCase()}">${course.level}</span>
                         <span>${course.language}</span>
                       </div>
                       <p class="text-muted mt-1" style="font-size: 0.85rem;">${course.description || 'No description'}</p>
                     </div>
                   </div>
                 `).join('')}
               </div>`
          }
        </div>
      `;

      this.currentTrack = trackName;
      this.updateAIContext({ track: trackName });
    } catch (error) {
      throw error;
    }
  }

  // Render All Courses Page
  async renderCourses(container) {
    try {
      const response = await api.getCourses();
      const courses = response.courses || [];

      container.innerHTML = `
        <div class="section">
          <h2 class="section-title">All Courses</h2>
          <p class="section-subtitle">${courses.length} courses available</p>
          <div class="tracks-grid mt-3">
            ${courses.map(course => `
              <div class="course-card" style="flex: none;" onclick="app.navigateToCourse('${course.id}')">
                <img src="${course.thumbnail}" alt="${course.title}" class="course-thumbnail">
                <div class="course-info">
                  <h3 class="course-title">${course.title}</h3>
                  <div class="course-meta">
                    <span class="course-tag ${course.level.toLowerCase()}">${course.level}</span>
                    <span>${course.language}</span>
                  </div>
                  <p class="text-muted mt-1" style="font-size: 0.85rem;">${course.description || 'No description'}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } catch (error) {
      throw error;
    }
  }

  // Render Course/Video Player Page
  async renderCourse(container, courseId) {
    try {
      const courseResponse = await api.getCourse(courseId);
      const course = courseResponse.course;

      if (!course) {
        throw new Error('Course not found');
      }

      this.currentCourse = course;
      this.updateAIContext({ 
        track: course.track, 
        videoTitle: course.title,
        level: course.level
      });

      container.innerHTML = `
        <div class="video-player-container">
          <div class="video-section">
            <div class="video-wrapper">
              <iframe 
                src="https://www.youtube.com/embed/videoseries?list=${course.playlistId}" 
                title="${course.title}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
              </iframe>
            </div>
            <div style="padding: var(--spacing-md);">
              <h2 style="font-size: 1.5rem; margin-bottom: var(--spacing-sm);">${course.title}</h2>
              <div class="course-meta mb-2">
                <span class="course-tag ${course.level.toLowerCase()}">${course.level}</span>
                <span>${course.track}</span>
                <span>${course.language}</span>
              </div>
              <p class="text-muted">${course.description || 'No description available'}</p>
              
              <div style="margin-top: var(--spacing-md); display: flex; gap: var(--spacing-sm);">
                <button class="btn btn-primary" onclick="app.markComplete()">
                  ✓ Mark as Complete
                </button>
                <button class="btn btn-outline" onclick="app.askAIAboutCourse()">
                  🤖 Ask AI about this course
                </button>
              </div>
            </div>
          </div>
          
          <div class="video-sidebar">
            <div class="sidebar-header">
              <h3 style="font-size: 1rem;">Course Content</h3>
              <p class="text-muted" style="font-size: 0.85rem;">YouTube Playlist</p>
            </div>
            <div class="videos-list" id="videosList">
              <div style="padding: var(--spacing-md); text-align: center; color: var(--text-muted);">
                <p>Loading playlist videos...</p>
                <p style="font-size: 0.85rem; margin-top: var(--spacing-xs);">Videos will appear here from YouTube</p>
              </div>
            </div>
          </div>
        </div>
      `;

      // Try to load playlist videos
      this.loadPlaylistVideos(course.playlistId);

    } catch (error) {
      throw error;
    }
  }

  async loadPlaylistVideos(playlistId) {
    try {
      const response = await api.getPlaylistVideos(playlistId);
      const videosList = document.getElementById('videosList');

      if (response.useEmbed || !response.videos) {
        videosList.innerHTML = `
          <div style="padding: var(--spacing-md);">
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              This course uses a YouTube playlist. All videos are accessible through the embedded player above.
            </p>
            <p style="color: var(--text-muted); font-size: 0.85rem; margin-top: var(--spacing-sm);">
              Use the playlist controls in the video player to navigate between videos.
            </p>
          </div>
        `;
        return;
      }

      if (response.videos.length === 0) {
        videosList.innerHTML = `
          <div style="padding: var(--spacing-md); text-align: center; color: var(--text-muted);">
            No videos found in this playlist.
          </div>
        `;
        return;
      }

      videosList.innerHTML = response.videos.map((video, index) => `
        <div class="video-item ${index === 0 ? 'active' : ''}" onclick="app.playVideo('${video.videoId}')">
          <img src="${video.thumbnail || 'https://via.placeholder.com/120x67'}" alt="${video.title}" class="video-thumbnail">
          <div class="video-item-info">
            <div class="video-item-title">${video.title}</div>
          </div>
        </div>
      `).join('');

    } catch (error) {
      console.error('Failed to load playlist:', error);
    }
  }

  playVideo(videoId) {
    // Update iframe to play specific video
    const iframe = document.querySelector('.video-wrapper iframe');
    if (iframe && this.currentCourse) {
      iframe.src = `https://www.youtube.com/embed/${videoId}?list=${this.currentCourse.playlistId}`;
      
      // Update active state
      document.querySelectorAll('.video-item').forEach(item => item.classList.remove('active'));
      event.currentTarget.classList.add('active');
    }
  }

  markComplete() {
    if (!auth.isLoggedIn()) {
      ui.showModal('login');
      return;
    }

    if (this.currentCourse) {
      api.updateProgress(this.currentCourse.id, null, true)
        .then(response => {
          if (response.success) {
            auth.updateUserStats(response.xp, response.level, auth.currentUser.streak);
            ui.showToast('Course marked as complete! +10 XP', 'success');
          }
        })
        .catch(err => console.error('Failed to update progress:', err));
    }
  }

  askAIAboutCourse() {
    if (this.currentCourse) {
      this.toggleAIAssistant();
      setTimeout(() => {
        const input = document.getElementById('aiInput');
        if (input) {
          input.value = `Tell me more about ${this.currentCourse.title}`;
        }
      }, 300);
    }
  }

  updateAIContext(context) {
    this.aiContext = { ...this.aiContext, ...context };
  }

  // Admin Panel
  async renderAdmin(container) {
    if (!auth.isAdmin()) {
      container.innerHTML = `
        <div class="section text-center">
          <h2>Access Denied</h2>
          <p class="text-muted">You need admin privileges to access this page.</p>
          <button class="btn btn-primary mt-2" onclick="app.navigate('home')">Go Home</button>
        </div>
      `;
      return;
    }

    try {
      const [coursesResponse, usersResponse] = await Promise.all([
        api.getCourses(),
        api.getAllUsers()
      ]);

      const courses = coursesResponse.courses || [];
      const users = usersResponse.users || [];

      container.innerHTML = `
        <div class="admin-panel">
          <h2 class="section-title">Admin Panel</h2>
          
          <div class="admin-tabs mt-3">
            <button class="admin-tab active" onclick="app.showAdminTab('courses')">Courses</button>
            <button class="admin-tab" onclick="app.showAdminTab('users')">Users</button>
          </div>

          <div id="adminCourses">
            <div class="flex justify-between items-center mb-3">
              <h3>Course Management</h3>
              <button class="btn btn-primary" onclick="ui.showModal('addCourse')">+ Add Course</button>
            </div>
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Track</th>
                  <th>Level</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${courses.map(course => `
                  <tr>
                    <td>${course.title}</td>
                    <td>${course.track}</td>
                    <td><span class="course-tag ${course.level.toLowerCase()}">${course.level}</span></td>
                    <td>
                      <button class="btn btn-icon" style="width: 32px; height: 32px; font-size: 0.9rem;" onclick="app.deleteCourse('${course.id}')">🗑</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div id="adminUsers" class="hidden">
            <h3>User Management</h3>
            <table class="admin-table mt-2">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Subscription</th>
                  <th>Level</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${users.map(user => `
                  <tr>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.role}</td>
                    <td>
                      <select class="form-input" style="padding: 4px 8px; font-size: 0.85rem;" onchange="app.updateUserSubscription('${user.id}', this.value)">
                        <option value="free" ${user.subscription === 'free' ? 'selected' : ''}>Free</option>
                        <option value="premium" ${user.subscription === 'premium' ? 'selected' : ''}>Premium</option>
                      </select>
                    </td>
                    <td>${user.level}</td>
                    <td>
                      ${user.role !== 'admin' ? `
                        <button class="btn btn-icon" style="width: 32px; height: 32px; font-size: 0.9rem;" onclick="app.deleteUser('${user.id}')">🗑</button>
                      ` : '-'}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } catch (error) {
      throw error;
    }
  }

  showAdminTab(tab) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');

    if (tab === 'courses') {
      document.getElementById('adminCourses').classList.remove('hidden');
      document.getElementById('adminUsers').classList.add('hidden');
    } else {
      document.getElementById('adminCourses').classList.add('hidden');
      document.getElementById('adminUsers').classList.remove('hidden');
    }
  }

  async deleteCourse(courseId) {
    if (!confirm('Are you sure you want to delete this course?')) return;

    try {
      await api.deleteCourse(courseId);
      ui.showToast('Course deleted successfully', 'success');
      this.navigate('admin');
    } catch (error) {
      ui.showToast('Failed to delete course: ' + error.message, 'error');
    }
  }

  async updateUserSubscription(userId, subscription) {
    try {
      await api.updateUserSubscription(userId, subscription);
      ui.showToast(`User subscription updated to ${subscription}`, 'success');
    } catch (error) {
      ui.showToast('Failed to update subscription: ' + error.message, 'error');
    }
  }

  async deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      await api.deleteUser(userId);
      ui.showToast('User deleted successfully', 'success');
      this.navigate('admin');
    } catch (error) {
      ui.showToast('Failed to delete user: ' + error.message, 'error');
    }
  }

  // Auth handlers
  async handleLogin(event) {
    event.preventDefault();
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;

    ui.showLoading('Signing in...');

    const result = await auth.login(email, password);

    if (result.success) {
      ui.hideLoading();
      ui.hideModal();
      ui.showToast('Welcome back!', 'success');
      
      if (auth.isAdmin()) {
        setTimeout(() => this.navigate('admin'), 500);
      } else {
        setTimeout(() => this.navigate('home'), 500);
      }
    } else {
      ui.hideLoading();
      ui.showToast(result.error || 'Login failed', 'error');
    }
  }

  async handleRegister(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;

    ui.showLoading('Creating account...');

    const result = await auth.register(email, password, name);

    if (result.success) {
      ui.hideLoading();
      ui.hideModal();
      ui.showToast('Account created successfully!', 'success');
      setTimeout(() => this.navigate('home'), 500);
    } else {
      ui.hideLoading();
      ui.showToast(result.error || 'Registration failed', 'error');
    }
  }

  async handleAddCourse(event) {
    event.preventDefault();
    const form = event.target;
    
    const courseData = {
      title: form.title.value,
      playlistId: form.playlistId.value,
      track: form.track.value,
      level: form.level.value,
      language: form.language.value,
      description: form.description.value
    };

    ui.showLoading('Adding course...');

    try {
      await api.createCourse(courseData);
      ui.hideLoading();
      ui.hideModal();
      ui.showToast('Course added successfully!', 'success');
      this.navigate('admin');
    } catch (error) {
      ui.hideLoading();
      ui.showToast('Failed to add course: ' + error.message, 'error');
    }
  }

  showProfile() {
    ui.showModal('profile');
  }

  logout() {
    auth.logout();
    ui.showToast('Logged out successfully', 'success');
  }

  navigateToCourse(courseId) {
    this.navigate('course', courseId);
  }

  // AI Assistant
  toggleAIAssistant() {
    const panel = document.getElementById('aiPanel');
    panel.classList.toggle('active');
  }

  async sendAIMessage() {
    const input = document.getElementById('aiInput');
    const message = input.value.trim();

    if (!message) return;

    // Add user message
    const messagesContainer = document.getElementById('aiMessages');
    messagesContainer.innerHTML += `
      <div class="ai-message ai-user">${this.escapeHtml(message)}</div>
    `;

    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Show typing indicator
    const typingId = 'typing-' + Date.now();
    messagesContainer.innerHTML += `
      <div class="ai-message ai-bot" id="${typingId}">Thinking...</div>
    `;
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    try {
      const response = await api.chatWithAI(message, this.aiContext);
      
      // Remove typing indicator
      document.getElementById(typingId).remove();
      
      // Add AI response
      messagesContainer.innerHTML += `
        <div class="ai-message ai-bot">${this.escapeHtml(response.response)}</div>
      `;
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    } catch (error) {
      document.getElementById(typingId).textContent = 'Sorry, I\'m having trouble right now. Please try again.';
    }
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize app when DOM is ready
const app = new App();
