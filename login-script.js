// Login form handler
document.getElementById('year').textContent = new Date().getFullYear();

const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const rememberMe = document.getElementById('remember-me').checked;

    // Basic validation
    if (!email || !password) {
      alert('Please fill in all fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    // Password validation (minimum 6 characters)
    if (password.length < 6) {
      alert('Password must be at least 6 characters long');
      return;
    }

    // Store login data
    const loginData = {
      email: email,
      password: password,
      rememberMe: rememberMe,
      loginTime: new Date().toISOString()
    };

    localStorage.setItem('tycoon_login', JSON.stringify(loginData));
    localStorage.setItem('tycoon_current_user', JSON.stringify({ email: email, loginTime: new Date() }));

    // Show success message and redirect
    alert('Login successful! Redirecting...');
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 500);
  });
}

// Social login handlers
document.getElementById('google-login')?.addEventListener('click', (e) => {
  e.preventDefault();
  alert('Google login integration coming soon!');
});

document.getElementById('facebook-login')?.addEventListener('click', (e) => {
  e.preventDefault();
  alert('Facebook login integration coming soon!');
});

// Back button
document.getElementById('nav-back')?.addEventListener('click', (e) => {
  e.preventDefault();
  window.location.href = 'HOMEPAGE.html';
});