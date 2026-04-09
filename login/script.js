const stepEmail    = document.getElementById('step-email');
const stepPassword = document.getElementById('step-password');
const emailInput   = document.getElementById('emailInput');
const passwordInput= document.getElementById('passwordInput');
const emailChip    = document.getElementById('emailChip');
const emailError   = document.getElementById('emailError');
const passwordError= document.getElementById('passwordError');
const togglePw     = document.getElementById('togglePw');

// ── Demo credentials ──────────────────────────────────────────────────────────
const DEMO_EMAIL    = 'user@gmail.com';
const DEMO_PASSWORD = '1234';

// ── Step 1: Next (email) ──────────────────────────────────────────────────────
document.getElementById('btnNext').addEventListener('click', () => {
  const email = emailInput.value.trim();

  if (!email) {
    showError(emailError, 'Enter an email or phone number');
    return;
  }

  if (!isValidEmail(email)) {
    showError(emailError, 'Enter a valid email address');
    return;
  }

  emailError.textContent = '';
  emailChip.textContent  = email;

  stepEmail.classList.add('hidden');
  stepPassword.classList.remove('hidden');
  passwordInput.focus();
});

// ── Step 2: Back ──────────────────────────────────────────────────────────────
document.getElementById('btnBack').addEventListener('click', () => {
  stepPassword.classList.add('hidden');
  stepEmail.classList.remove('hidden');
  passwordError.textContent = '';
  emailInput.focus();
});

// ── Step 2: Sign in ───────────────────────────────────────────────────────────
document.getElementById('btnSignIn').addEventListener('click', () => {
  const email    = emailInput.value.trim();
  const password = passwordInput.value;

  if (!password) {
    showError(passwordError, 'Enter a password');
    return;
  }

  if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
    alert('Sign in successful!');
    // window.location.href = '/dashboard';
  } else {
    showError(passwordError, 'Wrong password. Try again or click Forgot password.');
  }
});

// ── Show/hide password ────────────────────────────────────────────────────────
togglePw.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';
  togglePw.textContent = isHidden ? 'Hide' : 'Show';
});

// ── Enter key support ─────────────────────────────────────────────────────────
emailInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('btnNext').click();
});

passwordInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('btnSignIn').click();
});

// ── Helpers ───────────────────────────────────────────────────────────────────
function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

function showError(el, msg) {
  el.textContent = msg;
}
