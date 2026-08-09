// Minimal homepage script for welcome page
document.getElementById('year').textContent = new Date().getFullYear();

// Simple navigation
document.getElementById('nav-login')?.addEventListener('click', (e) => {
  e.preventDefault();
  window.location.href = 'login.html';
});

document.getElementById('nav-register')?.addEventListener('click', (e) => {
  e.preventDefault();
  window.location.href = 'register.html';
});
