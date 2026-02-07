// Simple localStorage helpers
const STORAGE_KEYS = {
  USER: 'promptvault_user'
};

function saveUser(user) {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

function getUser() {
  const raw = localStorage.getItem(STORAGE_KEYS.USER);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.USER);
}

// Require login for app pages (call from other pages)
function requireAuth() {
  const user = getUser();
  if (!user) {
    window.location.href = 'login.html';
  }
}

// Small toast
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

// Used by login.html to handle sign in / up
function handleAuthSubmit(mode) {
  const nameInput = document.getElementById('auth-name');
  const emailInput = document.getElementById('auth-email');
  const passInput = document.getElementById('auth-pass');

  const email = emailInput.value.trim();
  const password = passInput.value.trim();
  const name = nameInput ? nameInput.value.trim() : '';

  if (!email || !password || (mode === 'signup' && !name)) {
    showToast('Please fill all fields');
    return;
  }

  const user = { name: name || 'PromptVault User', email };
  saveUser(user);
  showToast('Welcome, ' + user.name);

  setTimeout(() => {
    window.location.href = 'index.html';
  }, 800);
}
