import { postLogin } from '../api/authApi';
import type { LoginRequest } from '../object/auth';

function sanitise(value: string): string {
  return value
    .replace(/[<>"'`;]/g, '')
    .trim()
    .slice(0, 128);
}

export function renderLoginPage(): string {
  return `
    <header class="bb-header">
      <a class="bb-logo" href="#">
        <div class="bb-logo-circle">
          <svg viewBox="0 0 38 38" xmlns="http://www.w3.org/2000/svg">
            <circle cx="19" cy="19" r="17" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
            <circle cx="19" cy="19" r="6"  fill="none" stroke="#fff" stroke-width="2"/>
            <circle cx="19" cy="19" r="2.5" fill="#fff"/>
            <g stroke="#fff" stroke-width="1.8" stroke-linecap="round">
              <line x1="19" y1="2"  x2="19" y2="6"/>
              <line x1="19" y1="32" x2="19" y2="36"/>
              <line x1="2"  y1="19" x2="6"  y2="19"/>
              <line x1="32" y1="19" x2="36" y2="19"/>
              <line x1="6.5"  y1="6.5"  x2="9.3"  y2="9.3"/>
              <line x1="28.7" y1="28.7" x2="31.5" y2="31.5"/>
              <line x1="31.5" y1="6.5"  x2="28.7" y2="9.3"/>
              <line x1="9.3"  y1="28.7" x2="6.5"  y2="31.5"/>
            </g>
            <line x1="10" y1="19" x2="28" y2="19" stroke="rgba(255,255,255,0.25)" stroke-width="0.8"/>
            <line x1="19" y1="10" x2="19" y2="28" stroke="rgba(255,255,255,0.25)" stroke-width="0.8"/>
          </svg>
        </div>
      </a>

      <nav class="bb-nav">
        <a href="#">About Us</a>
        <a href="#">Contact Us</a>
        <a href="#">Register</a>
        <a href="#" class="active">Distributor Login</a>
      </nav>

      <div class="bb-nav-icons">
        <a href="#" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M19 0H5C2.239 0 0 2.239 0 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5V5c0-2.761-2.238-5-5-5zM8 19H5V8h3v11zM6.5 6.732c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z"/></svg>
        </a>
        <a href="#" aria-label="YouTube">
          <svg viewBox="0 0 24 24"><path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>
        </a>
      </div>
    </header>

    <main class="bb-main">
      <div class="login-container">
        <div class="login-box">
          <h1>LOGIN</h1>

          <div class="bb-field">
            <label for="userId">User ID</label>
            <input
              type="text"
              id="userId"
              autocomplete="username"
              autocorrect="off"
              autocapitalize="off"
              spellcheck="false"
              maxlength="64"
            />
          </div>

          <div class="bb-field">
            <label for="password">Password</label>
            <input
              type="password"
              id="password"
              autocomplete="current-password"
              maxlength="128"
            />
          </div>

          <div class="bb-extras">
            <label class="bb-remember">
              <input type="checkbox" id="rememberMe" />
              Remember Me
            </label>
            <a class="bb-forgot" href="#">Forgot Password</a>
          </div>

          <button id="loginBtn" autocomplete="off">
            <span class="btn-text">LOGIN</span>
            <span class="btn-spinner"></span>
          </button>

          <p id="errorMessage" role="alert" aria-live="assertive"></p>
        </div>
      </div>
    </main>

    <footer class="bb-footer">
      <div class="bb-footer-contact">
        <strong>BearingBank</strong><br/>
        Phone: (469) 919-6999<br/>
        Email: info@bearingbank.com
      </div>

      <div class="bb-footer-logo">
        <div class="bb-footer-logo-circle">
          <svg viewBox="0 0 54 54" xmlns="http://www.w3.org/2000/svg">
            <circle cx="27" cy="27" r="24" fill="none" stroke="#1a2f4a" stroke-width="2"/>
            <circle cx="27" cy="27" r="9"  fill="none" stroke="#1a2f4a" stroke-width="2.5"/>
            <circle cx="27" cy="27" r="3.5" fill="#1a2f4a"/>
            <g stroke="#1a2f4a" stroke-width="2.2" stroke-linecap="round">
              <line x1="27" y1="3"  x2="27" y2="9"/>
              <line x1="27" y1="45" x2="27" y2="51"/>
              <line x1="3"  y1="27" x2="9"  y2="27"/>
              <line x1="45" y1="27" x2="51" y2="27"/>
              <line x1="9.4"  y1="9.4"  x2="13.4" y2="13.4"/>
              <line x1="40.6" y1="40.6" x2="44.6" y2="44.6"/>
              <line x1="44.6" y1="9.4"  x2="40.6" y2="13.4"/>
              <line x1="13.4" y1="40.6" x2="9.4"  y2="44.6"/>
            </g>
            <line x1="14" y1="27" x2="40" y2="27" stroke="rgba(26,47,74,0.3)" stroke-width="1"/>
            <line x1="27" y1="14" x2="27" y2="40" stroke="rgba(26,47,74,0.3)" stroke-width="1"/>
          </svg>
        </div>
      </div>

      <div class="bb-footer-legal">
        © 2024 BearingBank. All rights reserved.<br/>
        <a href="#">Privacy</a> | <a href="#">Terms of use</a><br/>
        <a href="#">Cookie preferences</a>
      </div>
    </footer>
  `;
}

export function setupLoginPage(): void {
  const loginBtn = document.getElementById('loginBtn') as HTMLButtonElement | null;
  const errorElement = document.getElementById('errorMessage') as HTMLElement | null;

  if (!loginBtn || !errorElement) return;


const handleLogin = async (): Promise<void> => {

    const rawUserId = (document.getElementById('userId') as HTMLInputElement).value;
    const rawPassword = (document.getElementById('password') as HTMLInputElement).value;

    const userId = sanitise(rawUserId);
    const password = sanitise(rawPassword);

    errorElement.textContent = '';
    document.getElementById('userId')?.classList.remove('input-error');
    document.getElementById('password')?.classList.remove('input-error');

    if (!userId || !password) {
      if (!userId) document.getElementById('userId')?.classList.add('input-error');
      if (!password) document.getElementById('password')?.classList.add('input-error');
      errorElement.textContent = 'Please enter your User ID and password.';
      return;
    }

    if (isNaN(Number(userId))) {
      document.getElementById('userId')?.classList.add('input-error');
      errorElement.textContent = 'User ID must be a number.';
      return;
    }

    loginBtn.disabled = true;
    loginBtn.classList.add('loading');

    const credentials: LoginRequest = {
      Id: Number(userId),
      password,
    };

    try {
      const response = await postLogin(credentials);

      if (response.success) {
        (document.getElementById('password') as HTMLInputElement).value = '';
        (document.getElementById('userId') as HTMLInputElement).value = '';
        window.location.href = '/dashboard';
      } else {
        errorElement.textContent = response.error ?? 'Invalid credentials. Please try again.';
        loginBtn.disabled = false;
        loginBtn.classList.remove('loading');
      }
    } catch {
      errorElement.textContent = 'Unable to connect. Please try again later.';
      loginBtn.disabled = false;
      loginBtn.classList.remove('loading');
    }
  };

  loginBtn.addEventListener('click', handleLogin);

  ['userId', 'password'].forEach((id) => {
    document.getElementById(id)?.addEventListener('keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Enter') handleLogin();
    });
  });

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      (document.getElementById('password') as HTMLInputElement).value = '';
    }
  });
}