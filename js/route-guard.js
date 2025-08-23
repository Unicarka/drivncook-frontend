document.addEventListener('DOMContentLoaded', () => {
  const file = (window.location.pathname.split('/').pop() || 'index.html')
    .split('?')[0]
    .split('#')[0];
  const publicPages = ['login.html', 'register.html'];
  if (publicPages.includes(file)) return;

  // Vérification minimale: utilisateur connecté
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'login.html';
    return;
  }

  // Exception: admin.html exige le rôle admin
  if (file === 'admin.html') {
    const role = (localStorage.getItem('userType') || '').toLowerCase();
    if (role !== 'admin') {
      window.location.href = 'index.html';
      return;
    }
  }
});
  