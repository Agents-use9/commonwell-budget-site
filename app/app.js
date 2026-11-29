(() => {
  'use strict';

  const STORAGE_KEY = 'commonwell.household.v1';
  const defaults = window.COMMONWELL_DEFAULTS;
  const monthOptions = ['2026-10', '2026-11'];
  const navItems = [
    { id: 'overview', label: 'Overview', icon: 'overview' },
    { id: 'transactions', label: 'Transactions', icon: 'receipt' },
    { id: 'budgets', label: 'Budgets', icon: 'layers' },
    { id: 'goals', label: 'Savings goals', icon: 'target' },
    { id: 'bills', label: 'Bills & calendar', icon: 'calendar' },
    { id: 'insights', label: 'Insights', icon: 'chart' },
    { id: 'settings', label: 'Household settings', icon: 'settings' }
  ];
  const iconPaths = {
    overview: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="5" rx="1.5"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.5"/><rect x="3.5" y="12.5" width="7" height="8" rx="1.5"/>',
    receipt: '<path d="M6 3.5h12v17l-3-1.9-3 1.9-3-1.9-3 1.9v-17Z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    layers: '<path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z"/><path d="m4 12 8 4.4 8-4.4M4 16.5l8 4.4 8-4.4"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1.2"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M7.5 3.5v3M16.5 3.5v3M3.5 9h17M8 13h2m4 0h2m-8 3h2"/>',
    chart: '<path d="M4 19.5V12m5.3 7.5V7m5.4 12.5v-5m5.3 5V4.5"/><path d="M2.5 20.5h19"/>',
    settings: '<circle cx="12" cy="12" r="3.1"/><path d="m19.4 13.8 1.1.9-1.5 2.6-1.4-.5a7.6 7.6 0 0 1-1.6.9l-.3 1.5h-3l-.3-1.5a7.6 7.6 0 0 1-1.6-.9l-1.4.5-1.5-2.6 1.1-.9a7 7 0 0 1 0-1.8l-1.1-.9 1.5-2.6 1.4.5a7.6 7.6 0 0 1 1.6-.9l.3-1.5h3l.3 1.5a7.6 7.6 0 0 1 1.6.9l1.4-.5 1.5 2.6-1.1.9a7 7 0 0 1 0 1.8Z" transform="translate(-1.2 -1.2) scale(1.1)"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bell: '<path d="M18 9a6 6 0 0 0-12 0c0 7-2.5 7-2.5 9h17C20.5 16 18 16 18 9ZM10 21h4"/>',
    left: '<path d="m14.5 5-7 7 7 7"/>',
    right: '<path d="m9.5 5 7 7-7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    up: '<path d="m5 15 7-7 7 7"/>',
    arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
    arrowDownLeft: '<path d="M17 7 7 17m9 0H7V8"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.4"/><path d="m16 16 4.2 4.2"/>',
    home: '<path d="m3.5 10 8.5-7 8.5 7v10a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1V10Z"/><path d="M9 21v-7h6v7"/>',
    basket: '<path d="m4 9 2 11h12l2-11H4Z"/><path d="m8 9 4-6 4 6M8 13v3m4-3v3m4-3v3"/>',
    train: '<rect x="5" y="3" width="14" height="16" rx="4"/><path d="M8 19l-2 2m10-2 2 2M8 7h8m-8 5h.01M16 12h.01M9 16h6"/>',
    bolt: '<path d="m13.2 2.8-9 11h6.3l-.7 7.4 9-11h-6.3l.7-7.4Z"/>',
    cup: '<path d="M5 8h12v7a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V8Zm12 2h2a2.5 2.5 0 0 1 0 5h-2M8 3v2m4-2v2m4-2v2"/>',
    family: '<circle cx="12" cy="7" r="3"/><path d="M5.5 20v-2a6.5 6.5 0 0 1 13 0v2M4 11a2.3 2.3 0 1 0 0-4.6m-2 13v-1.3a4.2 4.2 0 0 1 3.2-4.1m14.8-3a2.3 2.3 0 1 0 0-4.6m2 13v-1.3a4.2 4.2 0 0 0-3.2-4.1"/>',
    heart: '<path d="M20.5 8.8c0 5.1-8.5 10.8-8.5 10.8S3.5 13.9 3.5 8.8A4.4 4.4 0 0 1 12 6.5a4.4 4.4 0 0 1 8.5 2.3Z"/>',
    lamp: '<path d="M8 4h8l4 8H4l4-8Zm4 8v5m-4 3h8m-7-3h6"/>',
    spark: '<path d="m12 2.8 1.8 6 6 1.8-6 1.8-1.8 6-1.8-6-6-1.8 6-1.8 1.8-6Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
    paw: '<circle cx="7" cy="8" r="1.7"/><circle cx="12" cy="6.5" r="1.7"/><circle cx="17" cy="8" r="1.7"/><circle cx="19.5" cy="12" r="1.5"/><path d="M6.5 16.5c0-2.3 2.3-4 5.5-4s5.5 1.7 5.5 4-1.5 3.5-3.2 3.5c-1 0-1.3-.7-2.3-.7s-1.3.7-2.3.7c-1.7 0-3.2-1.2-3.2-3.5Z"/>',
    shield: '<path d="M12 3 19 6v5c0 4.4-2.7 7.8-7 10-4.3-2.2-7-5.6-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.8v2m0 14.4v2M4.8 4.8l1.4 1.4m11.6 11.6 1.4 1.4M2.8 12h2m14.4 0h2M4.8 19.2l1.4-1.4M17.8 6.2l1.4-1.4"/>',
    wifi: '<path d="M3 8.7a14.5 14.5 0 0 1 18 0M6 12a9.7 9.7 0 0 1 12 0m-9 3.3a5 5 0 0 1 6 0M12 19h.01"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Zm0 0V21m4-14h8m-8 4h8"/>',
    download: '<path d="M12 3v12m-4-4 4 4 4-4M4 17v3h16v-3"/>',
    upload: '<path d="M12 16V4m-4 4 4-4 4 4M4 17v3h16v-3"/>',
    trash: '<path d="M4 7h16M10 11v6m4-6v6M6.5 7l1 13h9l1-13M9 7V4h6v3"/>',
    edit: '<path d="m4 16.5-.7 4.2 4.2-.7L19 8.5 15.5 5 4 16.5Z"/><path d="m13.8 6.7 3.5 3.5"/>',
    check: '<path d="m5 12 4.4 4.4L19.5 6.5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    wallet: '<rect x="3" y="5" width="18" height="15" rx="2.5"/><path d="M3 8h15a2 2 0 0 1 2 2v2h-4a2 2 0 0 0 0 4h4v1"/><path d="M16 14h.01"/>',
    calendarDays: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M7.5 3.5v3M16.5 3.5v3M3.5 9h17M8 13h.01M12 13h.01M16 13h.01M8 16h.01M12 16h.01"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    repeat: '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14 3v2a3 3 0 0 1-3 3H3"/>',
    dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    arrowRight: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
    sparkle: '<path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z"/><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z"/>'
  };

  const clone = (value) => JSON.parse(JSON.stringify(value));
  function loadState() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.schema === 1 && Array.isArray(parsed.transactions) && Array.isArray(parsed.budgets)) {
          return { ...clone(defaults), ...parsed };
        }
      }
    } catch (_) { /* A private browsing setting may disable storage; the session still works. */ }
    return clone(defaults);
  }
  let state = loadState();
  let toastTimer = 0;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const icon = (name, extra = '') => `<svg ${extra} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.spark}</svg>`;
  const money = (amount) => `NT$${Math.round(Number(amount) || 0).toLocaleString('en-US')}`;
  const signedMoney = (amount, type) => `${type === 'income' ? '+' : '−'}${money(amount)}`;
  const save = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) { /* Keep the current session usable without storage. */ }
  };
  const activeMonth = () => state.selectedMonth || '2026-11';
  const currentTransactions = () => state.transactions.filter((tx) => tx.date.slice(0, 7) === activeMonth()).sort((a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id)));
  const monthTotals = (month = activeMonth()) => {
    const rows = state.transactions.filter((tx) => tx.date.slice(0, 7) === month);
    return {
      income: rows.filter((tx) => tx.type === 'income').reduce((sum, tx) => sum + Number(tx.amount || 0), 0),
      spending: rows.filter((tx) => tx.type === 'expense').reduce((sum, tx) => sum + Number(tx.amount || 0), 0),
      rows
    };
  };
  const budgetTotal = () => state.budgets.reduce((sum, item) => sum + Number(item.limit || 0), 0);
  const monthSavingsPlan = () => Number(state.monthlySavingsPlan?.[activeMonth()] || 0);
  const pct = (part, whole) => whole > 0 ? Math.max(0, Math.min(100, Math.round((part / whole) * 100))) : 0;
  const categorySpent = (label, month = activeMonth()) => state.transactions.filter((tx) => tx.date.slice(0, 7) === month && tx.type === 'expense' && tx.category === label).reduce((sum, tx) => sum + Number(tx.amount || 0), 0);
  const categoryByLabel = (label) => state.budgets.find((item) => item.label === label) || null;
  const monthDate = (month) => new Date(`${month}-01T12:00:00`);
  const monthLabel = (month = activeMonth(), options = { month: 'long', year: 'numeric' }) => monthDate(month).toLocaleDateString('en-US', options);
  const dateLabel = (date, options = { month: 'short', day: 'numeric' }) => new Date(`${date}T12:00:00`).toLocaleDateString('en-US', options);
  const numberOfDays = (month) => new Date(monthDate(month).getFullYear(), monthDate(month).getMonth() + 1, 0).getDate();
  const categoryStyle = (label) => {
    const item = categoryByLabel(label);
    return item ? `--accent:${item.color};--accent-bg:${item.color}1A;` : '--accent:#5a805e;--accent-bg:#e9f3e7;';
  };
  const routeName = () => {
    const value = (location.hash || '#/overview').replace(/^#\/?/, '').split('/')[0];
    return navItems.some((item) => item.id === value) ? value : 'overview';
  };

  function toast(message) {
    const region = $('#toast-region');
    if (!region) return;
    region.innerHTML = `<div class="toast">${esc(message)}</div>`;
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { region.innerHTML = ''; }, 2700);
  }

  function navMarkup(item, mobile = false) {
    const active = routeName() === item.id ? ' active' : '';
    const label = mobile && item.short ? item.short : item.label;
    return `<a class="nav-link${active}" href="#/${item.id}" data-page="${item.id}"><span class="nav-icon">${icon(item.icon)}</span><span>${esc(label)}</span></a>`;
  }
  function renderNav() {
    $('#primary-nav').innerHTML = navItems.map((item) => navMarkup(item)).join('');
    const mobile = navItems.slice(0, 5).map((item, index) => ({ ...item, short: ['Home', 'Activity', 'Plan', 'Goals', 'Bills'][index] }));
    $('#mobile-nav').innerHTML = mobile.map((item) => navMarkup(item, true)).join('');
    setNavActive();
  }
  function setNavActive() {
    const route = routeName();
    $$('[data-page]').forEach((el) => el.classList.toggle('active', el.dataset.page === route));
  }
  function renderPeriod() {
    const month = activeMonth();
    const index = monthOptions.indexOf(month);
    $('#period-control').innerHTML = `<div class="period-label"><span class="period-kicker">Budget period</span><span class="period-month">${esc(monthLabel(month))}</span></div><div class="period-arrows"><button class="period-arrow" type="button" data-action="prev-month" aria-label="Previous month" ${index <= 0 ? 'disabled' : ''}>${icon('left')}</button><button class="period-arrow" type="button" data-action="next-month" aria-label="Next month" ${index < 0 || index >= monthOptions.length - 1 ? 'disabled' : ''}>${icon('right')}</button></div>`;
    $('#notification-icon').innerHTML = icon('bell');
  }
  function pageHead(eyebrow, title, subtitle, actions = '') {
    return `<div class="page-head"><div class="page-head-copy"><p class="eyebrow">${esc(eyebrow)}</p><h1>${title}</h1><p class="page-subtitle">${subtitle}</p></div>${actions ? `<div class="head-actions">${actions}</div>` : ''}</div>`;
  }
  function actionButton(label, action, kind = 'primary', iconName = 'plus', extra = '') {
    return `<button class="button button-${kind}" type="button" data-action="${action}" ${extra}>${icon(iconName)}<span>${esc(label)}</span></button>`;
  }
  function statCard(label, value, detail, iconName, primary = false, footClass = '') {
    return `<article class="stat-card${primary ? ' primary' : ''}"><div class="stat-top"><span class="stat-label">${esc(label)}</span><span class="stat-icon">${icon(iconName)}</span></div><div class="stat-value">${esc(value)}</div><div class="stat-foot"><span class="${footClass}">${esc(detail)}</span></div><svg class="stat-spark" viewBox="0 0 80 30" fill="none" aria-hidden="true"><path d="M2 23c9 1 11-8 19-6s10 5 18-2 12 4 19-1 12-8 20-11" stroke-width="2" stroke-linecap="round"/></svg></article>`;
  }
  function transactionIcon(tx) {
    if (tx.type === 'income') return 'arrowDownLeft';
    const item = categoryByLabel(tx.category);
    return item?.icon || 'dots';
  }
  function transactionRow(tx) {
    const detail = tx.type === 'income' ? 'Income · deposit' : `${tx.category} · ${tx.account || 'Everyday account'}`;
    return `<div class="transaction-item"><span class="transaction-symbol" style="${categoryStyle(tx.category)}">${icon(transactionIcon(tx))}</span><div class="transaction-copy"><span class="transaction-title">${esc(tx.description)}</span><span class="transaction-meta">${esc(dateLabel(tx.date))} · ${esc(detail)}</span></div><span class="transaction-amount${tx.type === 'income' ? ' income' : ''}">${esc(signedMoney(tx.amount, tx.type))}</span></div>`;
  }
  function budgetRow(item, month = activeMonth()) {
    const spent = categorySpent(item.label, month);
    const used = pct(spent, item.limit);
    const remaining = Number(item.limit || 0) - spent;
    return `<div class="budget-row"><div class="budget-row-top"><span class="category-ident"><span class="category-icon" style="color:${esc(item.color)}">${icon(item.icon)}</span><span class="category-name">${esc(item.label)}</span></span><span class="category-amount">${money(spent)} <span class="muted-inline">/ ${money(item.limit)}</span></span></div><div class="progress-track"><div class="progress-fill${spent > item.limit ? ' over' : ''}" style="width:${Math.min(100, used)}%;--fill:${esc(item.color)}"></div></div><div class="budget-row-foot"><span>${spent > item.limit ? `${money(Math.abs(remaining))} over` : `${money(Math.max(0, remaining))} left`}</span><span>${used}% used</span></div></div>`;
  }
  function overviewChart(month) {
    const rows = state.transactions.filter((tx) => tx.date.slice(0, 7) === month && tx.type === 'expense');
    const weeks = [
      { label: 'Wk 1', from: 1, to: 7 }, { label: 'Wk 2', from: 8, to: 14 },
      { label: 'Wk 3', from: 15, to: 21 }, { label: 'Wk 4', from: 22, to: 31 }
    ];
    const maxWeekly = Math.max(1, budgetTotal() / 4, ...weeks.map((week) => rows.filter((tx) => { const day = Number(tx.date.slice(8, 10)); return day >= week.from && day <= week.to; }).reduce((sum, tx) => sum + Number(tx.amount), 0)));
    const bars = weeks.map((week) => {
      const spent = rows.filter((tx) => { const day = Number(tx.date.slice(8, 10)); return day >= week.from && day <= week.to; }).reduce((sum, tx) => sum + Number(tx.amount), 0);
      const planned = budgetTotal() / 4;
      return `<div class="bar-group"><div class="bar spent" style="height:${Math.max(4, Math.round(spent / maxWeekly * 100))}%" title="Spent ${money(spent)}"></div><div class="bar budget" style="height:${Math.max(4, Math.round(planned / maxWeekly * 100))}%" title="Budget ${money(planned)}"></div><div class="bar-labels">${week.label}</div></div>`;
    }).join('');
    return `<div class="chart-summary"><strong>${money(monthTotals(month).spending)}</strong><span>spent across the month</span></div><div class="chart-wrap"><div class="bar-chart" style="grid-template-columns:repeat(4,minmax(0,1fr))">${bars}</div></div><div class="chart-legend"><span class="legend-item"><span class="legend-dot"></span>Spent</span><span class="legend-item"><span class="legend-dot budget"></span>Planned share</span><span class="chart-note">Weeks are grouped by date</span></div>`;
  }
  function goalSummary() {
    const saved = state.goals.reduce((sum, goal) => sum + Number(goal.saved || 0), 0);
    const target = state.goals.reduce((sum, goal) => sum + Number(goal.target || 0), 0);
    const ratio = pct(saved, target);
    const top = state.goals.slice(0, 2).map((goal) => `<div class="goal-mini-row"><span>${esc(goal.name)}</span><strong>${money(goal.saved)} <span style="font-weight:400;color:#c2d0c4">/ ${money(goal.target)}</span></strong></div>`).join('');
    return `<section class="goal-summary"><div class="goal-summary-top"><div><p class="eyebrow" style="color:#b5c7b7">GROWING TOGETHER</p><h2 class="panel-heading">Your savings, in motion</h2><p class="panel-description">Small, steady deposits add up.</p></div><button class="button-text" type="button" data-route="/goals" style="color:#e1edcf">All goals ${icon('arrowRight')}</button></div><p class="goal-total">${money(saved)}<small>of ${money(target)}</small></p><div class="progress-track"><div class="progress-fill" style="width:${ratio}%"></div></div><div class="goal-summary-foot"><span>${ratio}% of your shared target</span><span>${state.goals.length} goals</span></div><div class="goal-list-mini">${top}</div></section>`;
  }

  function renderOverview() {
    const totals = monthTotals();
    const plan = monthSavingsPlan();
    const available = totals.income - totals.spending - plan;
    const used = pct(totals.spending, budgetTotal());
    const recent = currentTransactions().slice(0, 5);
    const topBudgets = [...state.budgets].sort((a, b) => categorySpent(b.label) - categorySpent(a.label)).slice(0, 5);
    const savingsRate = pct(plan, totals.income);
    const actions = actionButton('Add transaction', 'add-transaction', 'primary', 'plus');
    const stats = `<section class="stats-grid" aria-label="Monthly summary">${statCard('Income received', money(totals.income), 'Two household deposits', 'arrowDownLeft')}${statCard('Spent this month', money(totals.spending), `${used}% of your spending plan`, 'arrowUpRight')}${statCard('Savings planned', money(plan), `${savingsRate}% of income set aside`, 'target')}${statCard('Still to assign', money(available), 'After spending and savings', 'wallet', true, 'good')}</section>`;
    return `${pageHead('A HOME FOR YOUR MONEY', 'A clearer month, together.', `A steady look at ${monthLabel().toLowerCase()} — what came in, what went out, and what you’re building next.`, actions)}${stats}<div class="dashboard-grid"><div class="column-stack"><section class="panel cashflow-panel"><div class="panel-head"><div><h2 class="panel-heading">Spending rhythm</h2><p class="panel-description">Your month, week by week. A little context makes the numbers easier to read.</p></div><span class="pill"><span class="pill-dot"></span>On your plan</span></div>${overviewChart(activeMonth())}<div class="panel-cta-row"><button class="button-text" type="button" data-route="/insights">Explore your insights ${icon('arrowRight')}</button></div></section><section class="panel"><div class="panel-head"><div><h2 class="panel-heading">Recent activity</h2><p class="panel-description">The latest pieces of your household story.</p></div><button class="button-text" type="button" data-route="/transactions">All activity ${icon('arrowRight')}</button></div><div class="transaction-list">${recent.map(transactionRow).join('')}</div></section></div><div class="column-stack"><section class="panel"><div class="panel-head"><div><h2 class="panel-heading">Plan check-in</h2><p class="panel-description">A few categories worth keeping in view.</p></div><button class="button-text" type="button" data-route="/budgets">Full plan ${icon('arrowRight')}</button></div><div class="budget-list">${topBudgets.map((item) => budgetRow(item)).join('')}</div><div class="budget-total"><span>Monthly spending plan</span><strong>${money(budgetTotal())}</strong></div></section>${goalSummary()}<section class="next-bill-card panel"><div class="panel-head"><div><h2 class="panel-heading">Coming up</h2><p class="panel-description">Your next household reminders.</p></div><button class="button-text" type="button" data-route="/bills">See bills ${icon('arrowRight')}</button></div>${state.bills.filter((bill) => !bill.paid).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 2).map((bill) => `<div class="bill-row"><span class="bill-icon" style="--bill-color:${esc(bill.color)}">${icon(bill.icon)}</span><div class="bill-copy"><div class="bill-name">${esc(bill.name)}</div><div class="bill-meta">Due ${esc(dateLabel(bill.due, { month: 'short', day: 'numeric' }))}</div></div><span class="bill-amount">${money(bill.amount)}</span><span class="bill-status soon">Soon</span></div>`).join('')}</section></div></div>`;
  }

  function renderTransactions() {
    const rows = currentTransactions();
    const totals = monthTotals();
    const tableRows = rows.map((tx) => `<tr data-row-category="${esc(tx.category)}" data-row-search="${esc(`${tx.description} ${tx.category} ${tx.account || ''}`.toLowerCase())}"><td><span class="table-primary">${esc(tx.description)}</span><div class="table-secondary">${esc(dateLabel(tx.date, { month: 'short', day: 'numeric', year: 'numeric' }))}</div></td><td><span class="table-pill ${tx.type}">${esc(tx.category)}</span></td><td>${esc(tx.account || 'Everyday account')}</td><td class="table-amount${tx.type === 'income' ? ' positive' : ''}">${esc(signedMoney(tx.amount, tx.type))}</td><td><div class="table-actions"><button class="icon-action" type="button" data-action="edit-transaction" data-id="${esc(tx.id)}" aria-label="Edit ${esc(tx.description)}" title="Edit">${icon('edit')}</button><button class="icon-action danger" type="button" data-action="delete-transaction" data-id="${esc(tx.id)}" aria-label="Delete ${esc(tx.description)}" title="Delete">${icon('trash')}</button></div></td></tr>`).join('');
    const categories = [...new Set(rows.map((tx) => tx.category))].sort();
    const options = ['<option value="all">All categories</option>', ...categories.map((item) => `<option value="${esc(item)}">${esc(item)}</option>`)].join('');
    return `${pageHead('EVERY LITTLE PIECE', 'Transactions', `A complete, searchable record for ${monthLabel().toLowerCase()}. Add or adjust an entry whenever life changes.`, `${actionButton('Add transaction', 'add-transaction', 'primary', 'plus')}<button class="button button-quiet" type="button" data-action="export-csv">${icon('download')}<span>Export CSV</span></button>`)}<div class="stats-grid">${statCard('Income', money(totals.income), 'Deposits this month', 'arrowDownLeft')}${statCard('Outflow', money(totals.spending), 'Household spending', 'arrowUpRight')}${statCard('Entries', String(rows.length), 'Across all categories', 'receipt')}${statCard('Net so far', money(totals.income - totals.spending), 'Before planned savings', 'wallet', true)}</div><section class="panel"><div class="panel-head"><div><h2 class="panel-heading">Activity ledger</h2><p class="panel-description">${rows.length} entries · amounts shown in New Taiwan dollars</p></div><span class="pill"><span class="pill-dot"></span>Saved on this device</span></div><div class="filter-row"><label class="search-field"><span class="sr-only">Search transactions</span>${icon('search')}<input class="input" id="transaction-search" type="search" placeholder="Search a shop, note or category" autocomplete="off"></label><label><span class="sr-only">Filter by category</span><select class="select" id="transaction-category-filter">${options}</select></label><label><span class="sr-only">Filter by type</span><select class="select" id="transaction-type-filter"><option value="all">All activity</option><option value="income">Income</option><option value="expense">Spending</option></select></label></div><div class="table-wrap"><table class="data-table"><thead><tr><th>What</th><th>Category</th><th>Account</th><th style="text-align:right">Amount</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody id="transaction-table-body">${tableRows}</tbody></table><div class="table-empty" id="transaction-empty">No matching entries. Try another search or add a transaction.</div></div></section>`;
  }

  function renderBudgets() {
    const totals = monthTotals();
    const remaining = budgetTotal() - totals.spending;
    const cards = state.budgets.map((item) => {
      const spent = categorySpent(item.label);
      const share = pct(spent, item.limit);
      const left = Number(item.limit || 0) - spent;
      return `<article class="budget-card panel"><div class="panel-head"><div class="category-ident"><span class="category-icon" style="color:${esc(item.color)}">${icon(item.icon)}</span><div><h2 class="panel-heading">${esc(item.label)}</h2><p class="panel-description">${share >= 100 ? 'A small reset may help.' : 'Room to make the next choice.'}</p></div></div><button class="icon-action danger" type="button" data-action="delete-category" data-id="${esc(item.id)}" aria-label="Remove ${esc(item.label)} budget" title="Remove category">${icon('trash')}</button></div><p class="budget-details">${money(spent)} used · ${share}% of this month’s plan</p><div class="progress-track"><div class="progress-fill${spent > item.limit ? ' over' : ''}" style="width:${share}%;--fill:${esc(item.color)}"></div></div><div class="budget-row-foot"><span>${left >= 0 ? `${money(left)} left` : `${money(Math.abs(left))} over`}</span><label class="budget-edit">Limit <input type="number" min="0" step="500" value="${Number(item.limit)}" data-budget-id="${esc(item.id)}" aria-label="Monthly limit for ${esc(item.label)}"></label></div></article>`;
    }).join('');
    return `${pageHead('A PLAN WITH ROOM TO BREATHE', 'Budgets', `Give the important things a place, without asking every month to go perfectly.`, actionButton('Add category', 'add-category', 'primary', 'plus'))}<section class="budget-intro"><div><strong>${money(totals.spending)} spent of ${money(budgetTotal())}</strong><p>${remaining >= 0 ? `${money(remaining)} remains across your category plans.` : `${money(Math.abs(remaining))} above the total plan — use this as a conversation, not a verdict.`}</p></div><div class="budget-intro-total">${pct(totals.spending, budgetTotal())}%<small>of plan used</small></div></section><div class="section-grid">${cards}</div>`;
  }

  function renderGoals() {
    const saved = state.goals.reduce((sum, goal) => sum + Number(goal.saved || 0), 0);
    const target = state.goals.reduce((sum, goal) => sum + Number(goal.target || 0), 0);
    const ratio = pct(saved, target);
    const cards = state.goals.map((goal) => {
      const progress = pct(goal.saved, goal.target);
      const color = goal.color || '#315d4d';
      return `<article class="goal-card" style="--goal-color:${esc(color)};--goal-bg:${esc(color)}18"><div class="goal-card-head"><span class="goal-card-icon">${icon(goal.icon || 'target')}</span><span class="pill"><span class="pill-dot" style="background:${esc(color)}"></span>${progress}% there</span></div><h2>${esc(goal.name)}</h2><p class="goal-note">${esc(goal.note || 'A goal you are growing together.')}</p><div class="goal-balance"><strong>${money(goal.saved)}</strong><span>of ${money(goal.target)}</span></div><div class="goal-meter"><span style="width:${progress}%;background:${esc(color)}"></span></div><div class="goal-card-foot"><span>${money(Math.max(0, goal.target - goal.saved))} to go</span><span>${money(goal.monthly || 0)} / month</span></div><div class="goal-card-actions"><button class="button button-soft button-small" type="button" data-action="contribute-goal" data-id="${esc(goal.id)}">${icon('plus')}<span>Add to goal</span></button><button class="icon-action danger" type="button" data-action="delete-goal" data-id="${esc(goal.id)}" aria-label="Remove ${esc(goal.name)}">${icon('trash')}</button></div></article>`;
    }).join('');
    return `${pageHead('THE THINGS YOU’RE BUILDING', 'Savings goals', `A shared reason to keep going — and a visible way to notice every step.`, actionButton('Add a goal', 'add-goal', 'primary', 'plus'))}<section class="insight-hero"><article class="insight-card featured"><p class="eyebrow" style="color:#b5c7b7">A STEADY START</p><h2 class="panel-heading">You’ve already made room for what matters.</h2><div class="insight-big">${money(saved)}</div><p class="insight-detail">${money(target - saved)} to your combined target · ${ratio}% complete</p></article><article class="insight-card"><p class="eyebrow">THIS MONTH’S PROMISE</p><h2 class="panel-heading">Small contributions, on purpose.</h2><div class="insight-big">${money(state.goals.reduce((sum, goal) => sum + Number(goal.monthly || 0), 0))}</div><p class="insight-detail">Planned across ${state.goals.length} goals</p></article></section><div class="section-grid">${cards}</div>`;
  }

  function calendarMarkup() {
    const bills = state.bills;
    const year = 2026;
    const monthIndex = 11;
    const firstDay = new Date(year, monthIndex, 1).getDay();
    const days = new Date(year, monthIndex + 1, 0).getDate();
    const count = Math.ceil((firstDay + days) / 7) * 7;
    const labels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((label) => `<div class="calendar-label">${label}</div>`).join('');
    let cells = '';
    for (let index = 0; index < count; index += 1) {
      const day = index - firstDay + 1;
      if (day < 1 || day > days) {
        cells += '<div class="calendar-day muted">·</div>';
      } else {
        const date = `2026-12-${String(day).padStart(2, '0')}`;
        const hasBill = bills.some((bill) => bill.due === date && !bill.paid);
        const now = new Date();
        const today = date === `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
        cells += `<div class="calendar-day${hasBill ? ' has-bill' : ''}${today ? ' today' : ''}" title="${hasBill ? 'Bill due' : ''}"><span>${day}</span>${hasBill ? '<span class="calendar-bill-dot"></span>' : ''}</div>`;
      }
    }
    return `<div class="bill-calendar">${labels}${cells}</div>`;
  }
  function renderBills() {
    const unpaid = state.bills.filter((bill) => !bill.paid).sort((a, b) => a.due.localeCompare(b.due));
    const paid = state.bills.filter((bill) => bill.paid).sort((a, b) => a.due.localeCompare(b.due));
    const list = (items) => items.length ? items.map((bill) => `<div class="bill-row"><span class="bill-icon" style="--bill-color:${esc(bill.color || '#315d4d')}">${icon(bill.icon || 'calendar')}</span><div class="bill-copy"><div class="bill-name">${esc(bill.name)}</div><div class="bill-meta">${esc(bill.category)} · ${esc(bill.cadence || 'Monthly')} · due ${esc(dateLabel(bill.due, { month: 'short', day: 'numeric' }))}</div></div><span class="bill-amount">${money(bill.amount)}</span><span class="bill-status${bill.paid ? ' paid' : ' soon'}">${bill.paid ? 'Paid' : 'Upcoming'}</span><div class="bill-row-actions"><button class="button ${bill.paid ? 'button-quiet' : 'button-soft'} button-small" type="button" data-action="toggle-bill" data-id="${esc(bill.id)}">${icon(bill.paid ? 'repeat' : 'check')}<span>${bill.paid ? 'Undo' : 'Mark paid'}</span></button><button class="icon-action danger" type="button" data-action="delete-bill" data-id="${esc(bill.id)}" aria-label="Delete ${esc(bill.name)}">${icon('trash')}</button></div></div>`).join('') : '<p class="transaction-empty">No reminders here yet. Add a bill to make the next due date easier to remember.</p>';
    return `${pageHead('THE ROUTINE, MADE VISIBLE', 'Bills & calendar', `Keep recurring costs out of your head and on a shared page. Mark a bill paid when it’s handled.`, actionButton('Add a bill', 'add-bill', 'primary', 'plus'))}<div class="dashboard-grid"><div class="column-stack"><section class="panel"><div class="panel-head"><div><h2 class="panel-heading">Coming up next</h2><p class="panel-description">${unpaid.length} reminders still ahead · your checklist stays on this device.</p></div><span class="pill"><span class="pill-dot" style="background:#d69b4c"></span>${unpaid.length} open</span></div>${list(unpaid)}</section>${paid.length ? `<section class="panel"><div class="panel-head"><div><h2 class="panel-heading">Already handled</h2><p class="panel-description">Nice work — these are marked paid.</p></div></div>${list(paid)}</section>` : ''}</div><div class="column-stack"><section class="panel"><div class="panel-head"><div><h2 class="panel-heading">December 2026</h2><p class="panel-description">A quiet look at the dates ahead.</p></div><span class="pill">${unpaid.filter((bill) => bill.due.startsWith('2026-12')).length} due</span></div>${calendarMarkup()}<div class="chart-legend" style="margin-top:13px"><span class="legend-item"><span class="legend-dot" style="background:#d57c68"></span>Bill due</span></div></section><section class="insight-note"><span class="insight-note-icon">${icon('spark')}</span><p><strong>One small habit:</strong> take 10 minutes on payday to check the next two bills. It’s easier to adjust early than to recover later.</p></section></div></div>`;
  }

  function renderInsights() {
    const months = monthOptions;
    const values = months.map((month) => ({ month, ...monthTotals(month) }));
    const max = Math.max(1, ...values.flatMap((value) => [value.income, value.spending]));
    const bars = values.map((value) => `<div class="month-column"><div class="month-bars-stack"><div class="month-bar income" style="height:${Math.max(5, Math.round(value.income / max * 100))}%" title="Income ${money(value.income)}"></div><div class="month-bar" style="height:${Math.max(5, Math.round(value.spending / max * 100))}%" title="Spending ${money(value.spending)}"></div></div><label>${esc(monthLabel(value.month, { month: 'short' }))}</label></div>`).join('');
    const totals = monthTotals();
    const biggest = [...state.budgets].map((item) => ({ ...item, spent: categorySpent(item.label) })).sort((a, b) => b.spent - a.spent)[0];
    const breakdown = state.budgets.map((item) => ({ ...item, spent: categorySpent(item.label) })).filter((item) => item.spent > 0).sort((a, b) => b.spent - a.spent);
    const breakRows = breakdown.map((item) => `<div class="breakdown-row"><span class="breakdown-label"><span class="breakdown-swatch" style="--swatch:${esc(item.color)}"></span>${esc(item.label)}</span><span class="breakdown-track"><span style="width:${pct(item.spent, totals.spending)}%;--swatch:${esc(item.color)}"></span></span><span class="breakdown-value">${money(item.spent)}</span></div>`).join('');
    const rate = pct(monthSavingsPlan(), totals.income);
    return `${pageHead('PATTERNS, NOT PRESSURE', 'Household insights', `A few useful signals from your numbers — for better conversations, not perfect predictions.`, `<button class="button button-quiet" type="button" data-action="export-csv">${icon('download')}<span>Export activity</span></button>`)}<div class="insight-hero"><article class="insight-card featured"><p class="eyebrow" style="color:#b5c7b7">YOUR SAVING RHYTHM</p><h2 class="panel-heading">A steady ${rate}% is a real start.</h2><div class="insight-big">${money(monthSavingsPlan())}</div><p class="insight-detail">Planned savings this month from ${money(totals.income)} coming in.</p></article><article class="insight-card"><p class="eyebrow">LARGEST CATEGORY</p><h2 class="panel-heading">${esc(biggest?.label || 'No spending yet')}</h2><div class="insight-big">${money(biggest?.spent || 0)}</div><p class="insight-detail">${biggest ? `${pct(biggest.spent, totals.spending)}% of this month’s recorded spending.` : 'Add an expense to see a useful pattern.'}</p></article></div><div class="dashboard-grid"><div class="column-stack"><section class="panel"><div class="panel-head"><div><h2 class="panel-heading">Income & spending</h2><p class="panel-description">Two months together — a simple way to spot a shift.</p></div><div class="chart-legend" style="margin:0"><span class="legend-item"><span class="legend-dot budget"></span>Income</span><span class="legend-item"><span class="legend-dot"></span>Spending</span></div></div><div class="monthly-bars">${bars}</div></section><section class="panel"><div class="panel-head"><div><h2 class="panel-heading">Where it went</h2><p class="panel-description">Current month by household category.</p></div></div><div class="spending-breakdown">${breakRows}</div></section></div><div class="column-stack"><section class="panel"><div class="panel-head"><div><h2 class="panel-heading">A gentle read</h2><p class="panel-description">What the current plan suggests.</p></div><span class="stat-icon">${icon('spark')}</span></div><div class="insight-note"><span class="insight-note-icon">${icon('basket')}</span><p><strong>${esc(biggest?.label || 'Your plan')}</strong> is your largest recorded category this month. That may simply reflect what matters most at home; compare it with the limit before making a change.</p></div><div class="insight-note" style="margin-top:10px"><span class="insight-note-icon">${icon('target')}</span><p>Your savings plan is tracked separately from spending, so transfers to goals won’t inflate your day-to-day category totals.</p></div></section><section class="panel"><div class="panel-head"><div><h2 class="panel-heading">Make it useful</h2><p class="panel-description">Share a snapshot or keep a backup.</p></div></div><div class="setting-row"><div class="setting-copy"><strong>Download a monthly CSV</strong><span>Open it in a spreadsheet or share it at home.</span></div><button class="button button-soft button-small" type="button" data-action="export-csv">${icon('download')}<span>Download</span></button></div><div class="setting-row"><div class="setting-copy"><strong>Review the plan</strong><span>Adjust any category limit without losing your history.</span></div><button class="button button-quiet button-small" type="button" data-route="/budgets">${icon('arrowRight')}<span>Open budgets</span></button></div></section></div></div>`;
  }

  function renderSettings() {
    return `${pageHead('YOUR SHARED HOME SPACE', 'Household settings', 'Your information stays in this browser. Choose what to save, bring in, or take with you.', '')}<div class="settings-layout"><nav class="settings-nav" aria-label="Settings sections"><button class="active" type="button" data-settings-target="privacy">Privacy & data</button><button type="button" data-settings-target="backup">Backups</button><button type="button" data-settings-target="about">About Commonwell</button></nav><div><section class="settings-card" id="privacy"><div class="settings-card-head"><h2>Private by default</h2><p>Commonwell is a static, offline-first household budget. No account sign-in is needed.</p></div><div class="privacy-callout">${icon('lock')}<p><strong>On this device only.</strong> Your entries are saved in this browser’s local storage. The app makes no network requests and does not send your household data to a server.</p></div><div class="setting-row"><div class="setting-copy"><strong>Currency</strong><span>Amounts in this demo are shown in New Taiwan dollars.</span></div><div class="setting-control"><span class="pill">NT$ · TWD</span></div></div><div class="setting-row"><div class="setting-copy"><strong>Budget period</strong><span>Choose a month with the arrows in the top bar.</span></div><div class="setting-control"><span class="pill">${esc(monthLabel())}</span></div></div></section><section class="settings-card" id="backup"><div class="settings-card-head"><h2>Take your data with you</h2><p>Download a copy, or restore a JSON backup made by this app.</p></div><div class="setting-row"><div class="setting-copy"><strong>Download household backup</strong><span>Includes transactions, budget limits, bills, and savings goals.</span></div><button class="button button-soft button-small" type="button" data-action="export-json">${icon('download')}<span>Download JSON</span></button></div><div class="setting-row"><div class="setting-copy"><strong>Restore a backup</strong><span>Import a Commonwell JSON file on this device.</span></div><button class="button button-quiet button-small" type="button" data-action="import-data">${icon('upload')}<span>Choose file</span></button></div><div class="setting-row"><div class="setting-copy"><strong>Export transactions</strong><span>One CSV file for ${esc(monthLabel().toLowerCase())}.</span></div><button class="button button-quiet button-small" type="button" data-action="export-csv">${icon('download')}<span>Download CSV</span></button></div><input id="import-file" class="sr-only" type="file" accept="application/json,.json"></section><section class="settings-card" id="about"><div class="settings-card-head"><h2>A calmer way to plan</h2><p>Commonwell is built for the people who share a home and the money decisions that come with it.</p></div><div class="setting-row"><div class="setting-copy"><strong>Reset demo household</strong><span>Restore the original example figures and remove changes saved on this device.</span></div><button class="button button-danger button-small" type="button" data-action="reset-data">${icon('repeat')}<span>Reset demo</span></button></div><p class="inline-help" style="margin:12px 0 0">There are no connected bank accounts, trackers, or external services in this demo.</p></section></div></div>`;
  }

  function render() {
    renderPeriod();
    setNavActive();
    const page = $('#page-content');
    const route = routeName();
    const views = { overview: renderOverview, transactions: renderTransactions, budgets: renderBudgets, goals: renderGoals, bills: renderBills, insights: renderInsights, settings: renderSettings };
    page.innerHTML = (views[route] || renderOverview)();
    if (route === 'transactions') applyTransactionFilters();
  }

  function openModal(title, subtitle, body, submitLabel = 'Save changes') {
    $('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="backdrop-close"><section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">${esc(title)}</h2><p>${esc(subtitle)}</p></div><button class="modal-close" type="button" data-action="close-modal" aria-label="Close dialog">${icon('close')}</button></div>${body}<div class="form-foot"><button class="button button-quiet" type="button" data-action="close-modal">Cancel</button><button class="button button-primary" type="submit" form="commonwell-form">${esc(submitLabel)}</button></div></section></div>`;
    const first = $('#modal-root input, #modal-root select');
    if (first) first.focus();
  }
  function closeModal() { $('#modal-root').innerHTML = ''; }
  function monthDateForNewEntry() {
    const today = new Date();
    const current = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
    if (activeMonth() === current) return `${current}-${String(today.getDate()).padStart(2, '0')}`;
    return `${activeMonth()}-${String(numberOfDays(activeMonth())).padStart(2, '0')}`;
  }
  function openTransactionForm(id = null) {
    const tx = id ? state.transactions.find((item) => item.id === id) : null;
    const categories = state.budgets.map((item) => `<option value="${esc(item.label)}" ${tx?.category === item.label ? 'selected' : ''}>${esc(item.label)}</option>`).join('');
    const body = `<form id="commonwell-form" class="form-grid"><input type="hidden" name="recordId" value="${esc(tx?.id || '')}"><div class="form-field full"><label for="entry-description">Description</label><input id="entry-description" name="description" maxlength="80" required placeholder="e.g. Weekly market shop" value="${esc(tx?.description || '')}"></div><div class="form-field"><label for="entry-amount">Amount</label><div class="prefix-wrap"><span>NT$</span><input id="entry-amount" name="amount" type="number" min="1" step="1" required placeholder="0" value="${tx ? Number(tx.amount) : ''}"></div></div><div class="form-field"><label for="entry-type">Type</label><select id="entry-type" name="type"><option value="expense" ${!tx || tx.type === 'expense' ? 'selected' : ''}>Spending</option><option value="income" ${tx?.type === 'income' ? 'selected' : ''}>Income</option></select></div><div class="form-field"><label for="entry-category">Category</label><select id="entry-category" name="category">${categories}<option value="Income" ${tx?.category === 'Income' ? 'selected' : ''}>Income</option></select></div><div class="form-field"><label for="entry-date">Date</label><input id="entry-date" name="date" type="date" required value="${esc(tx?.date || monthDateForNewEntry())}"></div><div class="form-field full"><label for="entry-account">Account or note</label><input id="entry-account" name="account" maxlength="60" placeholder="Everyday account" value="${esc(tx?.account || 'Everyday account')}"></div></form>`;
    openModal(tx ? 'Adjust this entry' : 'Add a transaction', 'A clear note today makes next month easier.', body, tx ? 'Save entry' : 'Add transaction');
    $('#entry-type').addEventListener('change', () => {
      const category = $('#entry-category');
      if ($('#entry-type').value === 'income') category.value = 'Income';
      else if (category.value === 'Income') category.value = state.budgets[0]?.label || 'Home & housing';
    });
  }
  function openGoalForm(id = null) {
    const goal = id ? state.goals.find((item) => item.id === id) : null;
    const body = `<form id="commonwell-form" class="form-grid"><div class="form-field full"><label for="goal-name">Goal name</label><input id="goal-name" name="name" maxlength="55" required placeholder="e.g. A weekend away" value="${esc(goal?.name || '')}"></div><div class="form-field"><label for="goal-target">Target amount</label><div class="prefix-wrap"><span>NT$</span><input id="goal-target" name="target" type="number" min="1" step="1" required placeholder="80000" value="${goal ? Number(goal.target) : ''}"></div></div><div class="form-field"><label for="goal-saved">Already saved</label><div class="prefix-wrap"><span>NT$</span><input id="goal-saved" name="saved" type="number" min="0" step="500" value="${goal ? Number(goal.saved) : 0}"></div></div><div class="form-field"><label for="goal-monthly">Monthly contribution</label><div class="prefix-wrap"><span>NT$</span><input id="goal-monthly" name="monthly" type="number" min="0" step="500" value="${goal ? Number(goal.monthly || 0) : 3000}"></div></div><div class="form-field"><label for="goal-note">What is it for?</label><input id="goal-note" name="note" maxlength="80" placeholder="A reason to keep going" value="${esc(goal?.note || '')}"></div></form>`;
    openModal(goal ? 'Edit savings goal' : 'Name a new goal', 'Start with something that matters to your household.', body, goal ? 'Save goal' : 'Create goal');
  }
  function openContributionForm(id) {
    const goal = state.goals.find((item) => item.id === id);
    if (!goal) return;
    const body = `<form id="commonwell-form" class="form-grid"><input type="hidden" name="goalId" value="${esc(goal.id)}"><div class="form-field full"><label for="contribution-amount">Add to ${esc(goal.name)}</label><div class="prefix-wrap"><span>NT$</span><input id="contribution-amount" name="amount" type="number" min="100" step="100" required placeholder="5000" value="${Number(goal.monthly || 3000)}"></div></div><div class="form-field full"><p class="inline-help">Current balance: ${money(goal.saved)} of ${money(goal.target)}. This updates the goal tracker; it does not create a bank transfer.</p></div></form>`;
    openModal('Add a little momentum', 'Record a contribution you have already planned or made.', body, 'Update goal');
  }
  function openBillForm() {
    const categories = state.budgets.map((item) => `<option value="${esc(item.label)}">${esc(item.label)}</option>`).join('');
    const body = `<form id="commonwell-form" class="form-grid"><div class="form-field full"><label for="bill-name">Bill or reminder</label><input id="bill-name" name="name" maxlength="60" required placeholder="e.g. Home internet"></div><div class="form-field"><label for="bill-amount">Amount</label><div class="prefix-wrap"><span>NT$</span><input id="bill-amount" name="amount" type="number" min="1" required placeholder="1200"></div></div><div class="form-field"><label for="bill-due">Next due date</label><input id="bill-due" name="due" type="date" required value="2026-12-01"></div><div class="form-field"><label for="bill-category">Category</label><select id="bill-category" name="category">${categories}</select></div><div class="form-field"><label for="bill-cadence">Repeats</label><select id="bill-cadence" name="cadence"><option>Monthly</option><option>Every two weeks</option><option>Quarterly</option><option>Yearly</option><option>One-time</option></select></div></form>`;
    openModal('Add a bill reminder', 'A reminder only — Commonwell never moves money.', body, 'Add reminder');
  }
  function openCategoryForm() {
    const body = `<form id="commonwell-form" class="form-grid"><div class="form-field full"><label for="category-name">Category name</label><input id="category-name" name="name" maxlength="45" required placeholder="e.g. Garden & outdoors"></div><div class="form-field"><label for="category-limit">Monthly limit</label><div class="prefix-wrap"><span>NT$</span><input id="category-limit" name="limit" type="number" min="0" step="500" required placeholder="5000"></div></div><div class="form-field"><label for="category-color">Color</label><select id="category-color" name="color"><option value="#315D4D">Forest</option><option value="#D69B4C">Golden hour</option><option value="#668C9D">Blue grey</option><option value="#8A78A8">Soft violet</option><option value="#D57C68">Clay</option></select></div></form>`;
    openModal('Make a place for it', 'Add a category to your household’s monthly plan.', body, 'Add category');
  }
  function showNotifications() {
    const upcoming = state.bills.filter((bill) => !bill.paid).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
    const rows = upcoming.length ? upcoming.map((bill) => `<div class="reminder-item"><span class="bill-icon" style="--bill-color:${esc(bill.color || '#315d4d')}">${icon(bill.icon || 'calendar')}</span><span class="reminder-copy"><strong>${esc(bill.name)}</strong><span>Due ${esc(dateLabel(bill.due, { month: 'short', day: 'numeric' }))}</span></span><span class="reminder-amount">${money(bill.amount)}</span></div>`).join('') : '<p class="transaction-empty">You’re all caught up. Add a bill whenever you need a reminder.</p>';
    openModal('A few dates ahead', 'Upcoming household reminders.', `<div class="modal-list">${rows}</div><div style="margin-top:14px"><button class="button-text" type="button" data-route="/bills">Open bills & calendar ${icon('arrowRight')}</button></div>`, 'Done');
    $$('.form-foot button[type="submit"]').forEach((button) => button.addEventListener('click', closeModal));
  }
  function applyTransactionFilters() {
    const search = ($('#transaction-search')?.value || '').trim().toLowerCase();
    const category = $('#transaction-category-filter')?.value || 'all';
    const type = $('#transaction-type-filter')?.value || 'all';
    let shown = 0;
    $$('#transaction-table-body tr').forEach((row) => {
      const tx = state.transactions.find((item) => String(item.id) === row.querySelector('[data-id]')?.dataset.id);
      const rowText = row.dataset.rowSearch || '';
      const rowCategory = row.dataset.rowCategory || '';
      const rowType = row.querySelector('.table-pill')?.classList.contains('income') ? 'income' : 'expense';
      const matches = (!search || rowText.includes(search)) && (category === 'all' || category === rowCategory) && (type === 'all' || type === rowType);
      row.hidden = !matches;
      if (matches) shown += 1;
      void tx;
    });
    const empty = $('#transaction-empty');
    if (empty) empty.classList.toggle('visible', shown === 0);
  }
  function downloadFile(filename, body, type) {
    const blob = new Blob([body], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function csvCell(value) { return `"${String(value ?? '').replace(/"/g, '""')}"`; }
  function exportCsv() {
    const rows = currentTransactions().slice().reverse();
    const csv = [['Date', 'Description', 'Category', 'Type', 'Amount (TWD)', 'Account'], ...rows.map((tx) => [tx.date, tx.description, tx.category, tx.type, tx.amount, tx.account || ''])].map((line) => line.map(csvCell).join(',')).join('\r\n');
    downloadFile(`commonwell-${activeMonth()}-transactions.csv`, `\uFEFF${csv}`, 'text/csv;charset=utf-8');
    toast('Your monthly activity CSV is ready.');
  }
  function exportJson() {
    downloadFile(`commonwell-household-backup-${activeMonth()}.json`, JSON.stringify(state, null, 2), 'application/json');
    toast('Household backup downloaded.');
  }
  function closeIfBackdrop(event) {
    if (event.target.classList.contains('modal-backdrop')) closeModal();
  }
  function id(prefix) { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`; }

  document.addEventListener('click', (event) => {
    const settingsTarget = event.target.closest('[data-settings-target]');
    if (settingsTarget) {
      const target = document.getElementById(settingsTarget.dataset.settingsTarget);
      if (target) {
        $$('.settings-nav [data-settings-target]').forEach((item) => item.classList.toggle('active', item === settingsTarget));
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    const routeButton = event.target.closest('[data-route]');
    if (routeButton) {
      const route = routeButton.dataset.route;
      if (route) location.hash = `#${route}`;
      return;
    }
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const { action, id: recordId } = button.dataset;
    if (action === 'add-transaction') openTransactionForm();
    else if (action === 'edit-transaction') openTransactionForm(recordId);
    else if (action === 'delete-transaction') {
      if (window.confirm('Remove this transaction from the household ledger?')) {
        state.transactions = state.transactions.filter((tx) => String(tx.id) !== String(recordId)); save(); render(); toast('Transaction removed.');
      }
    } else if (action === 'add-category') openCategoryForm();
    else if (action === 'delete-category') {
      const category = state.budgets.find((item) => String(item.id) === String(recordId));
      if (category && window.confirm(`Remove the ${category.label} budget category? Existing transactions will stay in your ledger.`)) {
        state.budgets = state.budgets.filter((item) => String(item.id) !== String(recordId)); save(); render(); toast('Budget category removed.');
      }
    } else if (action === 'add-goal') openGoalForm();
    else if (action === 'edit-goal') openGoalForm(recordId);
    else if (action === 'contribute-goal') openContributionForm(recordId);
    else if (action === 'delete-goal') {
      const goal = state.goals.find((item) => String(item.id) === String(recordId));
      if (goal && window.confirm(`Remove “${goal.name}” from your savings goals?`)) { state.goals = state.goals.filter((item) => String(item.id) !== String(recordId)); save(); render(); toast('Savings goal removed.'); }
    } else if (action === 'add-bill') openBillForm();
    else if (action === 'toggle-bill') {
      const bill = state.bills.find((item) => String(item.id) === String(recordId));
      if (bill) { bill.paid = !bill.paid; save(); render(); toast(bill.paid ? 'Bill marked as paid.' : 'Bill marked as upcoming.'); }
    } else if (action === 'delete-bill') {
      const bill = state.bills.find((item) => String(item.id) === String(recordId));
      if (bill && window.confirm(`Remove the ${bill.name} reminder?`)) { state.bills = state.bills.filter((item) => String(item.id) !== String(recordId)); save(); render(); toast('Bill reminder removed.'); }
    } else if (action === 'notifications') showNotifications();
    else if (action === 'close-modal') closeModal();
    else if (action === 'backdrop-close') closeIfBackdrop(event);
    else if (action === 'prev-month' || action === 'next-month') {
      const index = monthOptions.indexOf(activeMonth());
      const next = index + (action === 'next-month' ? 1 : -1);
      if (monthOptions[next]) { state.selectedMonth = monthOptions[next]; save(); render(); }
    } else if (action === 'export-csv') exportCsv();
    else if (action === 'export-json') exportJson();
    else if (action === 'import-data') $('#import-file')?.click();
    else if (action === 'reset-data') {
      if (window.confirm('Reset the demo figures and remove saved edits on this device?')) { state = clone(defaults); save(); render(); toast('Demo household restored.'); }
    }
  });

  document.addEventListener('submit', (event) => {
    if (event.target.id !== 'commonwell-form') return;
    event.preventDefault();
    const form = event.target;
    const data = Object.fromEntries(new FormData(form).entries());
    const submitter = event.submitter;
    void submitter;
    if (data.recordId !== undefined) {
      const entry = { id: data.recordId || id('tx'), date: data.date, description: data.description.trim(), category: data.type === 'income' ? 'Income' : data.category, amount: Math.max(1, Math.round(Number(data.amount))), type: data.type, account: data.account.trim() || 'Everyday account' };
      if (data.recordId) state.transactions = state.transactions.map((tx) => String(tx.id) === String(data.recordId) ? entry : tx);
      else state.transactions.push(entry);
      state.transactions.sort((a, b) => a.date.localeCompare(b.date)); save(); closeModal(); render(); toast(data.recordId ? 'Transaction updated.' : 'Transaction added.');
    } else if (data.goalId !== undefined) {
      const goal = state.goals.find((item) => String(item.id) === String(data.goalId));
      if (goal) goal.saved = Number(goal.saved || 0) + Math.max(0, Math.round(Number(data.amount)));
      save(); closeModal(); render(); toast('Savings goal updated.');
    } else if (data.target !== undefined && data.name !== undefined) {
      const goal = { id: id('goal'), name: data.name.trim(), note: data.note.trim() || 'A goal you are growing together.', target: Math.max(1, Math.round(Number(data.target))), saved: Math.max(0, Math.round(Number(data.saved || 0))), monthly: Math.max(0, Math.round(Number(data.monthly || 0))), color: ['#315D4D', '#D69B4C', '#8A78A8'][state.goals.length % 3], icon: ['shield', 'sun', 'spark'][state.goals.length % 3] };
      state.goals.push(goal); save(); closeModal(); render(); toast('Savings goal added.');
    } else if (data.name !== undefined && data.due !== undefined) {
      const category = state.budgets.find((item) => item.label === data.category);
      state.bills.push({ id: id('bill'), name: data.name.trim(), category: data.category, amount: Math.max(1, Math.round(Number(data.amount))), due: data.due, cadence: data.cadence, paid: false, icon: category?.icon || 'calendar', color: category?.color || '#315D4D' });
      save(); closeModal(); render(); toast('Bill reminder added.');
    } else if (data.limit !== undefined && data.name !== undefined) {
      const color = data.color || '#315D4D';
      state.budgets.push({ id: id('cat'), label: data.name.trim(), icon: 'dots', limit: Math.max(0, Math.round(Number(data.limit))), color });
      save(); closeModal(); render(); toast('Budget category added.');
    }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (target.matches('[data-budget-id]')) {
      const item = state.budgets.find((budget) => String(budget.id) === String(target.dataset.budgetId));
      if (item) { item.limit = Math.max(0, Math.round(Number(target.value || 0))); save(); render(); toast(`${item.label} limit updated.`); }
    }
    if (target.id === 'transaction-category-filter' || target.id === 'transaction-type-filter') applyTransactionFilters();
    if (target.id === 'import-file' && target.files?.[0]) {
      const file = target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          if (imported?.schema !== 1 || !Array.isArray(imported.transactions) || !Array.isArray(imported.budgets) || !Array.isArray(imported.goals) || !Array.isArray(imported.bills)) throw new Error('This file is not a Commonwell backup.');
          if (!window.confirm('Replace the current household data with this backup?')) { target.value = ''; return; }
          state = { ...clone(defaults), ...imported };
          save(); render(); toast('Backup restored on this device.');
        } catch (error) { window.alert(error.message || 'Could not read this backup.'); }
        target.value = '';
      };
      reader.readAsText(file);
    }
  });
  document.addEventListener('input', (event) => {
    if (event.target.id === 'transaction-search') applyTransactionFilters();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && $('#modal-root .modal-backdrop')) closeModal();
  });
  window.addEventListener('hashchange', render);

  renderNav();
  render();
})();
