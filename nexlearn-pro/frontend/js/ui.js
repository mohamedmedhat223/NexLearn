// UI Helper Functions
class UIHelper {
  constructor() {
    this.currentModal = null;
  }

  // Show loading overlay
  showLoading(message = 'Loading...') {
    const overlay = document.getElementById('loadingOverlay');
    overlay.querySelector('p').textContent = message;
    overlay.classList.add('active');
  }

  hideLoading() {
    document.getElementById('loadingOverlay').classList.remove('active');
  }

  // Toast notifications
  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };
    
    toast.innerHTML = `
      <span style="font-size: 1.2rem;">${icons[type] || icons.info}</span>
      <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'slideIn 0.3s ease reverse';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Modal functions
  showModal(type) {
    const modal = document.getElementById('modalContent');
    const overlay = document.getElementById('modalOverlay');
    
    let content = '';
    
    switch (type) {
      case 'login':
        content = `
          <div class="modal-header">
            <h2 class="modal-title">Sign In</h2>
          </div>
          <form onsubmit="app.handleLogin(event)">
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" name="email" class="form-input" required placeholder="admin@nexlearn.com">
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" name="password" class="form-input" required placeholder="admin123">
            </div>
            <button type="submit" class="btn btn-primary btn-block btn-large">Sign In</button>
          </form>
          <p class="text-center mt-2 text-muted">
            Don't have an account? 
            <a href="#" onclick="app.showModal('register')" style="color: var(--primary);">Register</a>
          </p>
        `;
        break;
        
      case 'register':
        content = `
          <div class="modal-header">
            <h2 class="modal-title">Create Account</h2>
          </div>
          <form onsubmit="app.handleRegister(event)">
            <div class="form-group">
              <label class="form-label">Name</label>
              <input type="text" name="name" class="form-input" required placeholder="Your name">
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" name="email" class="form-input" required placeholder="your@email.com">
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" name="password" class="form-input" required minlength="6" placeholder="Min 6 characters">
            </div>
            <button type="submit" class="btn btn-primary btn-block btn-large">Create Account</button>
          </form>
          <p class="text-center mt-2 text-muted">
            Already have an account? 
            <a href="#" onclick="app.showModal('login')" style="color: var(--primary);">Sign In</a>
          </p>
        `;
        break;
        
      case 'addCourse':
        content = `
          <div class="modal-header">
            <h2 class="modal-title">Add New Course</h2>
          </div>
          <form onsubmit="app.handleAddCourse(event)">
            <div class="form-group">
              <label class="form-label">Course Title *</label>
              <input type="text" name="title" class="form-input" required placeholder="Enter course title">
            </div>
            <div class="form-group">
              <label class="form-label">YouTube Playlist ID *</label>
              <input type="text" name="playlistId" class="form-input" required placeholder="e.g., PLxxxxxxxxxxxx">
            </div>
            <div class="form-group">
              <label class="form-label">Track *</label>
              <select name="track" class="form-input" required>
                <option value="">Select track</option>
                <option value="Programming">Programming</option>
                <option value="Web Development">Web Development</option>
                <option value="Cyber Security">Cyber Security</option>
                <option value="AI & Machine Learning">AI & Machine Learning</option>
                <option value="Networking">Networking</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Level</label>
              <select name="level" class="form-input">
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Language</label>
              <select name="language" class="form-input">
                <option value="English">English</option>
                <option value="Arabic">Arabic</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea name="description" class="form-input" rows="3" placeholder="Course description"></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block btn-large">Add Course</button>
          </form>
        `;
        break;
        
      case 'profile':
        if (!auth.currentUser) return;
        content = `
          <div class="modal-header">
            <h2 class="modal-title">Profile</h2>
          </div>
          <div class="mb-3">
            <p><strong>Name:</strong> ${auth.currentUser.name}</p>
            <p><strong>Email:</strong> ${auth.currentUser.email}</p>
            <p><strong>Subscription:</strong> 
              <span class="course-tag ${auth.currentUser.subscription}">${auth.currentUser.subscription.toUpperCase()}</span>
            </p>
            <p><strong>Level:</strong> ${auth.currentUser.level}</p>
            <p><strong>XP:</strong> ${auth.currentUser.xp}</p>
            <p><strong>Streak:</strong> 🔥 ${auth.currentUser.streak} days</p>
          </div>
          ${auth.isAdmin() ? '<button class="btn btn-outline btn-block" onclick="app.navigate(\'admin\')">Admin Panel</button>' : ''}
        `;
        break;
    }
    
    modal.innerHTML = content;
    overlay.classList.add('active');
    this.currentModal = type;
  }

  hideModal() {
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.remove('active');
    this.currentModal = null;
  }

  // Create course card HTML
  createCourseCard(course) {
    return `
      <div class="course-card" onclick="app.navigateToCourse('${course.id}')">
        <img src="${course.thumbnail}" alt="${course.title}" class="course-thumbnail" onerror="this.src='https://via.placeholder.com/280x157?text=No+Thumbnail'">
        <div class="course-info">
          <h3 class="course-title">${course.title}</h3>
          <div class="course-meta">
            <span class="course-tag ${course.level.toLowerCase()}">${course.level}</span>
            <span>${course.language}</span>
          </div>
        </div>
      </div>
    `;
  }

  // Create track card HTML
  createTrackCard(track) {
    const icons = {
      'Programming': '💻',
      'Web Development': '🌐',
      'Cyber Security': '🔒',
      'AI & Machine Learning': '🤖',
      'Networking': '📡'
    };
    
    return `
      <div class="track-card" onclick="app.navigate('track', '${track.name}')">
        <div class="track-icon">${icons[track.name] || '📚'}</div>
        <h3>${track.name}</h3>
        <p>${track.description}</p>
        <div class="track-stats">
          <span>${track.courses} courses</span>
          <span>${track.level} level</span>
        </div>
      </div>
    `;
  }

  // Scroll horizontal container
  scrollCourses(direction) {
    const container = document.querySelector('.courses-scroll-container');
    if (container) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  }
}

// Create global instance
const ui = new UIHelper();
