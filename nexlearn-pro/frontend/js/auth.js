// Authentication Service
class AuthService {
  constructor() {
    this.currentUser = null;
    this.init();
  }

  async init() {
    const token = api.getToken();
    if (token) {
      try {
        const response = await api.getProfile();
        if (response.success) {
          this.currentUser = response.user;
          this.updateUI();
        }
      } catch (error) {
        console.error('Failed to load user profile:', error);
        api.clearToken();
      }
    }
  }

  isLoggedIn() {
    return !!this.currentUser;
  }

  isAdmin() {
    return this.currentUser?.role === 'admin';
  }

  isPremium() {
    return this.currentUser?.subscription === 'premium';
  }

  async login(email, password) {
    try {
      const response = await api.login(email, password);
      
      if (response.success) {
        this.currentUser = response.user;
        this.updateUI();
        
        // Update streak on login
        await api.updateStreak();
        
        return { success: true, user: response.user };
      }
      
      return { success: false, error: response.error };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async register(email, password, name) {
    try {
      const response = await api.register(email, password, name);
      
      if (response.success) {
        this.currentUser = response.user;
        this.updateUI();
        return { success: true, user: response.user };
      }
      
      return { success: false, error: response.error };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  logout() {
    this.currentUser = null;
    api.clearToken();
    this.updateUI();
    app.navigate('home');
  }

  updateUI() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const profileBtn = document.getElementById('profileBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const userInfo = document.getElementById('userInfo');

    if (this.isLoggedIn()) {
      loginBtn.style.display = 'none';
      registerBtn.style.display = 'none';
      profileBtn.style.display = 'flex';
      logoutBtn.style.display = 'flex';
      userInfo.style.display = 'flex';

      // Update user info
      document.getElementById('userLevel').textContent = `Lvl ${this.currentUser.level}`;
      document.getElementById('streakCount').textContent = this.currentUser.streak;
    } else {
      loginBtn.style.display = 'flex';
      registerBtn.style.display = 'flex';
      profileBtn.style.display = 'none';
      logoutBtn.style.display = 'none';
      userInfo.style.display = 'none';
    }
  }

  updateUserStats(xp, level, streak) {
    if (this.currentUser) {
      this.currentUser.xp = xp;
      this.currentUser.level = level;
      this.currentUser.streak = streak;
      
      document.getElementById('userLevel').textContent = `Lvl ${level}`;
      document.getElementById('streakCount').textContent = streak;
    }
  }
}

// Create global instance
const auth = new AuthService();
