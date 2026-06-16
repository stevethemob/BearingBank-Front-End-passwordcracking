import '../dashboard.css';
import { getAllCustomers, getAllBankaccountsByCustomerId, getBankaccountById } from '../api/dashboardApi.ts';
import type { Customer, Bankaccount } from '../object/dashboard';

type View = 'home' | 'customers' | 'accounts-by-customer' | 'account-by-id';

let currentView: View = 'home';

const BEARING_SVG = `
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
  </svg>`;

const FOOTER_SVG = `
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
  </svg>`;

export function renderDashboardPage(): string {
  return `
    <header class="bb-header">
      <a class="bb-logo" href="#">
        <div class="bb-logo-circle">${BEARING_SVG}</div>
      </a>
      <nav class="bb-nav">
        <a href="#" class="active">Dashboard</a>
        <a href="#" id="nav-logout">Logout</a>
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

    <main class="bb-main db-main">
      <div class="db-layout">
        <aside class="db-sidebar">
          <nav class="db-sidenav">
            <button class="db-sidenav-btn active" data-view="customers">All Customers</button>
            <button class="db-sidenav-btn" data-view="accounts-by-customer">Accounts by Customer</button>
            <button class="db-sidenav-btn" data-view="account-by-id">Account by ID</button>
          </nav>
        </aside>

        <section class="db-content">
          <div id="db-panel" class="db-panel">
            <p class="db-welcome">Select a section from the left to get started.</p>
          </div>
        </section>
      </div>
    </main>

    <footer class="bb-footer">
      <div class="bb-footer-contact">
        <strong>BearingBank</strong><br/>
        Phone: (469) 919-6999<br/>
        Email: info@bearingbank.com
      </div>
      <div class="bb-footer-logo">
        <div class="bb-footer-logo-circle">${FOOTER_SVG}</div>
      </div>
      <div class="bb-footer-legal">
        © 2024 BearingBank. All rights reserved.<br/>
        <a href="#">Privacy</a> | <a href="#">Terms of use</a><br/>
        <a href="#">Cookie preferences</a>
      </div>
    </footer>
  `;
}

export function setupDashboardPage(): void {
  const panel = document.getElementById('db-panel')!;
  const navBtns = document.querySelectorAll<HTMLButtonElement>('.db-sidenav-btn');

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentView = btn.dataset.view as View;
      renderPanel();
    });
  });

  document.getElementById('nav-logout')?.addEventListener('click', (e) => {
    e.preventDefault();
    // Clear stored access token and redirect
    sessionStorage.removeItem('accessToken');
    window.location.href = '/';
  });

  // Load customers view by default
  currentView = 'customers';
  navBtns[0]?.classList.add('active');
  renderPanel();

  function renderPanel() {
    switch (currentView) {
      case 'customers': return showCustomers();
      case 'accounts-by-customer': return showAccountsByCustomer();
      case 'account-by-id': return showAccountById();
    }
  }

  // --- All Customers ---
  async function showCustomers() {
    panel.innerHTML = `
      <div class="db-card">
        <h2 class="db-card-title">All Customers</h2>
        <div id="db-result" class="db-result"><span class="db-loading">Loading…</span></div>
      </div>`;

    try {
      const customers: Customer[] = await getAllCustomers();
      const result = document.getElementById('db-result')!;

      if (customers.length === 0) {
        result.innerHTML = `<p class="db-empty">No customers found.</p>`;
        return;
      }

      result.innerHTML = `
  <table class="db-table">
    <thead>
      <tr>
        <th>ID</th>
        <th>First Name</th>
        <th>Last Name</th>
      </tr>
    </thead>
    <tbody>
      ${customers.map(c => `
        <tr>
          <td>${c.id}</td>
          <td>${escapeHtml(c.firstName)}</td>
          <td>${escapeHtml(c.lastName)}</td>
        </tr>`).join('')}
    </tbody>
  </table>`;
    } catch {
      showError('db-result', 'Failed to load customers.');
    }
  }

  // --- Accounts by Customer ID ---
  function showAccountsByCustomer() {
    panel.innerHTML = `
      <div class="db-card">
        <h2 class="db-card-title">Accounts by Customer</h2>
        <div class="db-search-row">
          <div class="bb-field db-inline-field">
            <label for="customerId">Customer ID</label>
            <input type="number" id="customerId" min="1" placeholder="e.g. 42" />
          </div>
          <button class="db-search-btn" id="searchCustomerBtn">Search</button>
        </div>
        <div id="db-result" class="db-result"></div>
      </div>`;

    document.getElementById('searchCustomerBtn')?.addEventListener('click', fetchAccountsByCustomer);
    document.getElementById('customerId')?.addEventListener('keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Enter') fetchAccountsByCustomer();
    });
  }

  async function fetchAccountsByCustomer() {
    const input = (document.getElementById('customerId') as HTMLInputElement).value;
    const id = parseInt(input, 10);
    const result = document.getElementById('db-result')!;

    if (!id || id <= 0) {
      result.innerHTML = `<p class="db-error">Please enter a valid Customer ID.</p>`;
      return;
    }

    result.innerHTML = `<span class="db-loading">Loading…</span>`;

    try {
      const accounts: Bankaccount[] = await getAllBankaccountsByCustomerId(id);

      if (accounts.length === 0) {
        result.innerHTML = `<p class="db-empty">No accounts found for customer ${id}.</p>`;
        return;
      }

      result.innerHTML = `
        <table class="db-table">
          <thead>
            <tr>
              <th>Account ID</th>
              <th>Type</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            ${accounts.map(a => `
              <tr>
                <td>${a.id}</td>
                <td>${escapeHtml(a.type ?? '—')}</td>
                <td>${formatBalance(a.balance)}</td>
              </tr>`).join('')}
          </tbody>
        </table>`;
    } catch {
      showError('db-result', 'Failed to load accounts.');
    }
  }

  // --- Account by ID ---
  function showAccountById() {
    panel.innerHTML = `
      <div class="db-card">
        <h2 class="db-card-title">Account by ID</h2>
        <div class="db-search-row">
          <div class="bb-field db-inline-field">
            <label for="accountId">Account ID</label>
            <input type="number" id="accountId" min="1" placeholder="e.g. 7" />
          </div>
          <button class="db-search-btn" id="searchAccountBtn">Search</button>
        </div>
        <div id="db-result" class="db-result"></div>
      </div>`;

    document.getElementById('searchAccountBtn')?.addEventListener('click', fetchAccountById);
    document.getElementById('accountId')?.addEventListener('keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Enter') fetchAccountById();
    });
  }

  async function fetchAccountById() {
    const input = (document.getElementById('accountId') as HTMLInputElement).value;
    const id = parseInt(input, 10);
    const result = document.getElementById('db-result')!;

    if (!id || id <= 0) {
      result.innerHTML = `<p class="db-error">Please enter a valid Account ID.</p>`;
      return;
    }

    result.innerHTML = `<span class="db-loading">Loading…</span>`;

    try {
      const account: Bankaccount = await getBankaccountById(id);

      result.innerHTML = `
        <div class="db-detail-card">
          <div class="db-detail-row"><span class="db-detail-label">Account ID</span><span>${account.id}</span></div>
          <div class="db-detail-row"><span class="db-detail-label">Type</span><span>${escapeHtml(account.type ?? '—')}</span></div>
          <div class="db-detail-row"><span class="db-detail-label">Balance</span><span>${formatBalance(account.balance)}</span></div>
        </div>`;
    } catch (err: any) {
      if (err?.status === 404) {
        result.innerHTML = `<p class="db-empty">No account found with ID ${id}.</p>`;
      } else {
        showError('db-result', 'Failed to load account.');
      }
    }
  }

  function showError(containerId: string, message: string) {
    const el = document.getElementById(containerId);
    if (el) el.innerHTML = `<p class="db-error">${escapeHtml(message)}</p>`;
  }

  function formatBalance(balance: number | undefined): string {
    if (balance === undefined || balance === null) return '—';
    return balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}