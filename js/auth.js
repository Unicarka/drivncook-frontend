class AuthService {
    constructor() { this.baseUrl = 'http://localhost:8000'; }
  
    _bearer() {
      const t = localStorage.getItem('authToken');
      return t ? { Authorization: `Bearer ${t}` } : {};
    }
  
    async fetchWithAuth(path, options = {}) {
      const headers = { ...(options.headers || {}), ...this._bearer() };
      const res = await fetch(`${this.baseUrl}${path}`, { ...options, headers });
      if (res.status === 401) {
        await this.logout(false);
        throw new Error('Session expirée');
      }
      return res;
    }
  
    async login(email, password) {
      const r = await fetch(`${this.baseUrl}/users/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await r.json();
      if (!r.ok || !data.user || !data.token) {
        return { success: false, message: data.message || 'Email ou mot de passe incorrect' };
      }
      localStorage.setItem('authToken', data.token);
      if (data.refreshToken) localStorage.setItem('refreshToken', data.refreshToken);
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userType', String(data.user.role || 'user').toLowerCase().trim());
      localStorage.setItem('userEmail', data.user.email || '');
      localStorage.setItem('userName', data.user.name || '');
      return { success: true, user: data.user };
    }
  
    async getSession() {
      const t = localStorage.getItem('authToken');
      if (!t) return null;
      const res = await fetch(`${this.baseUrl}/users/me`, { headers: this._bearer() });
      if (!res.ok) return null;
      const data = await res.json();
      if (data?.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('userType', String(data.user.role || 'user').toLowerCase().trim());
        localStorage.setItem('userName', data.user.name || '');
        localStorage.setItem('isLoggedIn', 'true');
      }
      return data;
    }
  
    async logout(redirect = true) {
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          await fetch(`${this.baseUrl}/users/logout`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...this._bearer() },
            body: JSON.stringify({ refreshToken })
          });
        }
      } catch (_) {}
      finally {
        localStorage.clear();
        if (redirect) window.location.href = 'login.html';
      }
    }
  
    isLoggedIn() { return !!localStorage.getItem('authToken') && localStorage.getItem('isLoggedIn') === 'true'; }
    getCurrentUser() { const s = localStorage.getItem('user'); return s ? JSON.parse(s) : null; }
    getUserRole() { return localStorage.getItem('userType') || this.getCurrentUser()?.role || null; }
  }
  window.authService = new AuthService();
  