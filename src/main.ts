import './style.css';

import {
  renderLoginPage,
  setupLoginPage
} from './page/login';

import {
  renderDashboardPage,
  setupDashboardPage
} from './page/dashboard';

const app = document.querySelector('#app');

if (app) {
  if (window.location.pathname === '/dashboard') {
    if (!sessionStorage.getItem('accessToken')) {
      window.location.href = '/';
    } else {
      app.innerHTML = renderDashboardPage();
      setupDashboardPage();
    }
  } else {
    app.innerHTML = renderLoginPage();
    setupLoginPage();
  }
}