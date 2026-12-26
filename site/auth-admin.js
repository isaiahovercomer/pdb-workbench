// PDB Workbench — Google + LINE Dual OAuth, Bidirectional Account Linking, Usage Tracking & Owner Admin Console

const COPY = {
  zh: {
    signIn: '登入',
    account: '帳號',
    admin: '管理後台',
    accountTitle: '帳號與連結設定',
    close: '關閉',
    freeUsageNote: '所有轉檔與閱讀工具皆可於本機免費使用，無須登入。登入後可跨裝置綁定 Google 與 LINE 帳號並保留使用紀錄。',
    signInGoogle: '使用 Google 帳號登入',
    signInLine: '使用 LINE 帳號登入',
    noProviderConfigured: '目前尚未啟用登入服務，您仍可自由使用所有轉檔與閱讀工具。',
    lineInAppWarn: '偵測到您正在使用 LINE 內建瀏覽器，Google 登入可能會被阻擋。請改用 Safari／Chrome 開啟，或直接使用 LINE 帳號登入。',
    linkedAccountsTitle: '帳號綁定狀態（Google ↔ LINE）',
    linkedAccountsHint: '可同時綁定 Google 與 LINE，未來無論用哪一種方式登入，皆為同一位使用者。',
    connected: '已綁定',
    notConnected: '未綁定',
    linkGoogle: '綁定 Google',
    linkLine: '綁定 LINE',
    unlink: '解除綁定',
    unlinkConfirm: '確定要解除此登入方式的綁定嗎？',
    needTwoToUnlink: '至少需保留一種登入方式',
    signOut: '登出',
    signedOut: '已登出帳號。',
    noticeLinked: '帳號綁定成功！之後可直接藉著 Google 或 LINE 登入。',
    noticeMerged: '帳號已自動合併！原先兩邊的使用紀錄皆已完整保留。',
    errorRevoked: '此帳號目前已被停權，如有疑問請聯繫網站擁有者。',
    errorGeneric: '登入或綁定未完成，請稍後再試。',
    errorConflict: '此帳號已被其他使用者綁定，無法重複綁定。',
    errorCancelled: '已取消登入授權。',
    loginCount: '登入次數',
    adminTitle: '擁有者管理後台',
    totalUsers: '總使用者',
    activeUsers: '啟用中',
    revokedUsers: '已停權',
    linkedUsers: '雙重綁定',
    totalEvents: '總使用紀錄',
    events24h: '近 24 小時',
    events7d: '近 7 天',
    searchPlaceholder: '搜尋姓名、Email、ID…',
    statusAll: '全部狀態',
    statusActive: '啟用中',
    statusRevoked: '已停權',
    providerAll: '全部登入方式',
    providerGoogle: 'Google',
    providerLine: 'LINE',
    providerBoth: '雙重綁定（Google + LINE）',
    refresh: '重新整理',
    showingRange: '顯示第 {from}–{to} 位，共 {total} 位使用者',
    noUsersFound: '找不到符合條件的使用者。',
    prevPage: '上一頁',
    nextPage: '下一頁',
    loadMore: '載入更多',
    pageInfo: '第 {page} / {totalPages} 頁',
    eventsCount: '{n} 筆紀錄',
    backToUsers: '← 返回使用者列表',
    revokeBtn: '停權',
    restoreBtn: '恢復權限',
    revokePrompt: '請輸入停權原因（可留空）：',
    protectedSelf: '擁有者本人受保護',
    protectedOwner: '網站擁有者受保護',
    activityTitle: '使用紀錄時間軸',
    noEvents: '目前尚無使用紀錄。',
    loading: '載入中…',
    loadError: '載入失敗，請重試。',
    ownerBadge: '擁有者',
    revokedReason: '停權原因：',
  },
  en: {
    signIn: 'Sign In',
    account: 'Account',
    admin: 'Admin',
    accountTitle: 'Account & Linked Sign-In',
    close: 'Close',
    freeUsageNote: 'All conversion and reading tools work locally without signing in. Sign in to link Google & LINE and keep your activity.',
    signInGoogle: 'Sign in with Google',
    signInLine: 'Sign in with LINE',
    noProviderConfigured: 'Sign-in is not enabled yet. You can freely use all tools without an account.',
    lineInAppWarn: 'LINE in-app browser detected. Google sign-in may be blocked here — open in Safari/Chrome or sign in with LINE.',
    linkedAccountsTitle: 'Linked Accounts (Google ↔ LINE)',
    linkedAccountsHint: 'Link both Google and LINE so either sign-in opens the same account.',
    connected: 'Linked',
    notConnected: 'Not linked',
    linkGoogle: 'Link Google',
    linkLine: 'Link LINE',
    unlink: 'Unlink',
    unlinkConfirm: 'Unlink this sign-in method from your account?',
    needTwoToUnlink: 'Keep at least one sign-in method',
    signOut: 'Sign Out',
    signedOut: 'You have been signed out.',
    noticeLinked: 'Account linked! You can now sign in with either Google or LINE.',
    noticeMerged: 'Accounts merged! Your usage history from both accounts has been combined.',
    errorRevoked: 'This account has been revoked. Please contact the site owner.',
    errorGeneric: 'Sign-in or linking could not be completed. Please try again.',
    errorConflict: 'That account is already linked to another user.',
    errorCancelled: 'Sign-in was cancelled.',
    loginCount: 'Sign-ins',
    adminTitle: 'Owner Admin Console',
    totalUsers: 'Total Users',
    activeUsers: 'Active',
    revokedUsers: 'Revoked',
    linkedUsers: 'Linked Both',
    totalEvents: 'Total Events',
    events24h: 'Last 24h',
    events7d: 'Last 7d',
    searchPlaceholder: 'Search name, email, ID…',
    statusAll: 'All statuses',
    statusActive: 'Active',
    statusRevoked: 'Revoked',
    providerAll: 'All providers',
    providerGoogle: 'Google',
    providerLine: 'LINE',
    providerBoth: 'Both (Google + LINE)',
    refresh: 'Refresh',
    showingRange: 'Showing {from}–{to} of {total} users',
    noUsersFound: 'No matching users found.',
    prevPage: 'Previous',
    nextPage: 'Next',
    loadMore: 'Load More',
    pageInfo: 'Page {page} of {totalPages}',
    eventsCount: '{n} events',
    backToUsers: '← Back to Users',
    revokeBtn: 'Revoke',
    restoreBtn: 'Restore',
    revokePrompt: 'Enter a reason for revoking access (optional):',
    protectedSelf: 'Protected (your account)',
    protectedOwner: 'Protected (owner)',
    activityTitle: 'Usage Activity Timeline',
    noEvents: 'No usage events recorded yet.',
    loading: 'Loading…',
    loadError: 'Failed to load data. Please retry.',
    ownerBadge: 'Owner',
    revokedReason: 'Reason: ',
  },
};

function getCurrentLang() {
  try {
    const htmlLang = (document.documentElement?.lang || '').toLowerCase();
    if (htmlLang === 'en' || htmlLang.startsWith('en-')) return 'en';
    if (htmlLang.startsWith('zh')) return 'zh';
    const saved = localStorage.getItem('lang');
    if (saved === 'en') return 'en';
  } catch { /* ignore */ }
  return 'zh';
}

function tr(key, vars = null) {
  const lang = getCurrentLang();
  const table = COPY[lang] || COPY.zh;
  let text = table[key] || COPY.zh[key] || key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'className') node.className = v;
    else if (k === 'textContent') node.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else if (v === true) {
      node.setAttribute(k, '');
    } else {
      node.setAttribute(k, String(v));
    }
  }
  for (const child of Array.isArray(children) ? children : [children]) {
    if (child === null || child === undefined || child === false) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      node.append(document.createTextNode(String(child)));
    } else {
      node.append(child);
    }
  }
  return node;
}

function formatDate(iso) {
  if (!iso) return '—';
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString(getCurrentLang() === 'en' ? 'en-US' : 'zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

function makeAvatar(url, name, className) {
  if (url && /^https?:\/\//i.test(url)) {
    const img = el('img', {
      className,
      src: url,
      alt: '',
      referrerpolicy: 'no-referrer',
      loading: 'lazy',
    });
    img.addEventListener('error', () => {
      const fallback = el('span', { className, textContent: (name || '?').slice(0, 1).toUpperCase() });
      img.replaceWith(fallback);
    });
    return img;
  }
  return el('span', { className, textContent: (name || '?').slice(0, 1).toUpperCase() });
}

function isLineInAppBrowser() {
  return /\bLine\//i.test(navigator.userAgent || '');
}

function isOfflineFileProtocol() {
  return typeof location !== 'undefined' && location.protocol === 'file:';
}

const state = {
  config: { googleEnabled: false, lineEnabled: false },
  user: null,
  loaded: false,
  controlsWrap: null,
  accountBtn: null,
  adminBtn: null,
  accountDialog: null,
  adminDialog: null,
  adminState: {
    overview: null,
    q: '',
    status: 'all',
    provider: 'all',
    page: 1,
    limit: 50,
    users: [],
    total: 0,
    totalPages: 1,
    hasMore: false,
    selectedUserId: null,
    eventsData: null,
    eventsPage: 1,
  },
};

let toastTimer = null;
function showToast(message, isError = false) {
  if (!document.body) return;
  const existing = document.getElementById('pdb-auth-toast');
  if (existing) existing.remove();
  if (toastTimer) clearTimeout(toastTimer);

  const toast = el(
    'div',
    {
      id: 'pdb-auth-toast',
      className: `pdb-toast${isError ? ' is-error' : ''}`,
      role: 'status',
      'aria-live': 'polite',
      'data-no-i18n': true,
    },
    [
      el('span', { textContent: message }),
      el('button', {
        type: 'button',
        className: 'pdb-toast-close',
        'aria-label': tr('close'),
        textContent: '×',
        onClick: () => toast.remove(),
      }),
    ]
  );
  document.body.append(toast);
  toastTimer = setTimeout(() => toast.remove(), 6000);
}

function handleAuthQueryNotices() {
  if (isOfflineFileProtocol()) return;
  try {
    const url = new URL(location.href);
    const notice = url.searchParams.get('auth_notice');
    const error = url.searchParams.get('auth_error');
    if (!notice && !error) return;

    if (notice === 'linked') showToast(tr('noticeLinked'), false);
    else if (notice === 'merged') showToast(tr('noticeMerged'), false);
    else if (error === 'revoked') showToast(tr('errorRevoked'), true);
    else if (error === 'oauth_cancelled') showToast(tr('errorCancelled'), true);
    else if (error === 'provider_already_linked' || error === 'merge_provider_conflict') {
      showToast(tr('errorConflict'), true);
    } else if (error) {
      showToast(tr('errorGeneric'), true);
    }

    url.searchParams.delete('auth_notice');
    url.searchParams.delete('auth_error');
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch { /* ignore */ }
}

function currentNext() {
  return `${location.pathname}${location.search}${location.hash}`;
}

function buildAuthUrl(provider, mode = 'login') {
  const params = new URLSearchParams({ next: currentNext() });
  if (mode === 'link') params.set('mode', 'link');
  return `/api/auth/${provider}/start?${params.toString()}`;
}

function getActiveTabId() {
  const active = document.querySelector('.toolsbar button.active');
  return active?.id ? active.id.replace(/Tab$/, '') : 'project';
}

export function trackEvent(eventType, details = {}) {
  if (!state.user || isOfflineFileProtocol()) return;
  const payload = {
    eventType,
    targetTab: details.targetTab || getActiveTabId(),
    itemTitle: details.itemTitle || undefined,
    lang: details.lang || getCurrentLang(),
    query: details.query || undefined,
    meta: details.meta || undefined,
  };
  try {
    fetch('/api/usage/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
      credentials: 'same-origin',
    }).catch(() => {});
  } catch { /* ignore */ }
}

function renderHeaderButtons() {
  if (isOfflineFileProtocol()) return;
  const bar = document.querySelector('header .bar');
  if (!bar) return;

  let rightGroup = bar.querySelector('.pdb-bar-right');
  const langToggle = bar.querySelector('.language-toggle');
  if (!rightGroup) {
    rightGroup = el('div', { className: 'pdb-bar-right' });
    bar.append(rightGroup);
    if (langToggle) {
      rightGroup.append(langToggle);
    }
  }

  if (!state.controlsWrap) {
    state.controlsWrap = el('div', {
      className: 'pdb-auth-controls',
      'data-no-i18n': true,
    });
    if (langToggle && langToggle.parentElement === rightGroup) {
      rightGroup.insertBefore(state.controlsWrap, langToggle);
    } else {
      rightGroup.append(state.controlsWrap);
    }
  }

  if (!state.accountBtn) {
    state.accountBtn = el('button', {
      id: 'pdb-account-open',
      type: 'button',
      className: 'pdb-auth-btn',
      'data-no-i18n': true,
      onClick: () => openAccountDialog(),
    });
    state.controlsWrap.append(state.accountBtn);
  }

  state.accountBtn.textContent = '';
  if (state.user) {
    state.accountBtn.append(
      makeAvatar(state.user.avatarUrl, state.user.displayName || state.user.email, 'pdb-auth-avatar-sm'),
      el('span', { className: 'pdb-auth-label', textContent: state.user.displayName || tr('account') })
    );
    state.accountBtn.setAttribute('aria-label', tr('accountTitle'));
  } else {
    state.accountBtn.append(el('span', { textContent: tr('signIn') }));
    state.accountBtn.setAttribute('aria-label', tr('signIn'));
  }

  if (state.user?.isAdmin) {
    if (!state.adminBtn) {
      state.adminBtn = el('button', {
        id: 'pdb-admin-open',
        type: 'button',
        className: 'pdb-auth-btn pdb-auth-btn-admin',
        'data-no-i18n': true,
        onClick: () => openAdminDialog(),
      });
      state.controlsWrap.append(state.adminBtn);
    }
    state.adminBtn.textContent = tr('admin');
    state.adminBtn.hidden = false;
  } else if (state.adminBtn) {
    state.adminBtn.remove();
    state.adminBtn = null;
  }
}

function ensureDialog(id, extraClass = '') {
  let dlg = document.getElementById(id);
  if (!dlg) {
    dlg = el('dialog', {
      id,
      className: `pdb-dialog${extraClass ? ` ${extraClass}` : ''}`,
      'data-no-i18n': true,
    });
    dlg.addEventListener('click', e => {
      if (e.target === dlg) dlg.close();
    });
    document.body.append(dlg);
  }
  return dlg;
}

function renderAccountDialog() {
  const dlg = ensureDialog('pdb-account-dialog');
  state.accountDialog = dlg;
  dlg.textContent = '';

  const body = el('div', { className: 'pdb-dialog-body' });

  if (!state.user) {
    body.append(el('p', { className: 'pdb-note', textContent: tr('freeUsageNote') }));
    if (isLineInAppBrowser() && state.config.googleEnabled) {
      body.append(el('div', { className: 'pdb-warn-box', textContent: tr('lineInAppWarn') }));
    }

    const stack = el('div', { className: 'pdb-oauth-stack' });
    if (state.config.googleEnabled) {
      stack.append(
        el('a', {
          className: 'pdb-oauth-btn pdb-oauth-google',
          href: buildAuthUrl('google', 'login'),
          textContent: tr('signInGoogle'),
        })
      );
    }
    if (state.config.lineEnabled) {
      stack.append(
        el('a', {
          className: 'pdb-oauth-btn pdb-oauth-line',
          href: buildAuthUrl('line', 'login'),
          textContent: tr('signInLine'),
        })
      );
    }
    if (!state.config.googleEnabled && !state.config.lineEnabled) {
      stack.append(el('div', { className: 'pdb-empty', textContent: tr('noProviderConfigured') }));
    }
    body.append(stack);
  } else {
    const u = state.user;
    const identities = Array.isArray(u.identities) ? u.identities : [];
    const googleId = identities.find(i => i.provider === 'google');
    const lineId = identities.find(i => i.provider === 'line');
    const canUnlink = identities.length >= 2;

    body.append(
      el('div', { className: 'pdb-profile-card' }, [
        makeAvatar(u.avatarUrl, u.displayName || u.email, 'pdb-avatar-lg'),
        el('div', { className: 'pdb-profile-info' }, [
          el('div', { className: 'pdb-profile-name', textContent: u.displayName || tr('account') }),
          u.email ? el('div', { className: 'pdb-profile-email', textContent: u.email }) : null,
          el('div', {
            className: 'pdb-profile-email',
            textContent: `${tr('loginCount')}: ${u.loginCount || 1}`,
          }),
        ]),
      ])
    );

    body.append(el('h3', { className: 'pdb-section-title', textContent: tr('linkedAccountsTitle') }));
    body.append(el('p', { className: 'pdb-note', textContent: tr('linkedAccountsHint') }));

    const list = el('div', { className: 'pdb-link-list' });
    for (const [provider, label, idRow, enabled, linkLabel] of [
      ['google', 'Google', googleId, state.config.googleEnabled, tr('linkGoogle')],
      ['line', 'LINE', lineId, state.config.lineEnabled, tr('linkLine')],
    ]) {
      const actionArea = el('div');
      if (idRow) {
        const unlinkBtn = el('button', {
          type: 'button',
          className: 'pdb-btn pdb-btn-danger',
          disabled: !canUnlink,
          title: canUnlink ? tr('unlink') : tr('needTwoToUnlink'),
          textContent: tr('unlink'),
          onClick: async () => {
            if (!canUnlink) return;
            if (!window.confirm(tr('unlinkConfirm'))) return;
            unlinkBtn.disabled = true;
            try {
              const res = await fetch('/api/auth/unlink', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ provider }),
                credentials: 'same-origin',
              });
              const data = await res.json();
              if (!res.ok) throw new Error(data.error || 'unlink_failed');
              state.user = data.user;
              renderHeaderButtons();
              renderAccountDialog();
            } catch {
              showToast(tr('errorGeneric'), true);
              unlinkBtn.disabled = false;
            }
          },
        });
        actionArea.append(unlinkBtn);
      } else if (enabled) {
        actionArea.append(
          el('a', {
            className: 'pdb-btn pdb-btn-primary',
            href: buildAuthUrl(provider, 'link'),
            textContent: linkLabel,
          })
        );
      }

      list.append(
        el('div', { className: 'pdb-link-row' }, [
          el('div', { className: 'pdb-link-meta' }, [
            el('div', { className: 'pdb-link-provider' }, [
              el('span', {
                className: `pdb-badge ${provider === 'google' ? 'pdb-badge-google' : 'pdb-badge-line'}`,
                textContent: label,
              }),
              el('span', { textContent: idRow ? tr('connected') : tr('notConnected') }),
            ]),
            idRow
              ? el('div', {
                  className: 'pdb-link-sub',
                  textContent: idRow.email || idRow.displayName || idRow.providerSub,
                })
              : null,
          ]),
          actionArea,
        ])
      );
    }
    body.append(list);

    const footer = el('div', { className: 'pdb-account-footer' });
    if (u.isAdmin) {
      footer.append(
        el('button', {
          type: 'button',
          className: 'pdb-btn pdb-btn-primary',
          textContent: tr('admin'),
          onClick: () => {
            dlg.close();
            openAdminDialog();
          },
        })
      );
    }
    footer.append(
      el('button', {
        type: 'button',
        className: 'pdb-btn pdb-btn-danger',
        textContent: tr('signOut'),
        onClick: async () => {
          try {
            await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
          } catch { /* ignore */ }
          state.user = null;
          dlg.close();
          renderHeaderButtons();
          showToast(tr('signedOut'), false);
        },
      })
    );
    body.append(footer);
  }

  dlg.append(
    el('div', { className: 'pdb-dialog-wrap' }, [
      el('div', { className: 'pdb-dialog-header' }, [
        el('h2', { className: 'pdb-dialog-title', textContent: tr('accountTitle') }),
        el('button', {
          type: 'button',
          className: 'pdb-dialog-close',
          'aria-label': tr('close'),
          textContent: '×',
          onClick: () => dlg.close(),
        }),
      ]),
      body,
    ])
  );
}

function openAccountDialog() {
  renderAccountDialog();
  if (!state.accountDialog.open) state.accountDialog.showModal();
}

// === Owner Admin Console ===

async function fetchAdminOverview() {
  const res = await fetch('/api/admin/overview', { credentials: 'same-origin' });
  if (!res.ok) throw new Error('overview_failed');
  state.adminState.overview = await res.json();
}

async function fetchAdminUsers(append = false) {
  const a = state.adminState;
  const params = new URLSearchParams({
    page: String(a.page),
    limit: String(a.limit),
    status: a.status,
    provider: a.provider,
  });
  if (a.q) params.set('q', a.q);
  const res = await fetch(`/api/admin/users?${params.toString()}`, { credentials: 'same-origin' });
  if (!res.ok) throw new Error('users_failed');
  const data = await res.json();
  a.users = append ? [...a.users, ...data.users] : data.users;
  a.total = data.total;
  a.totalPages = data.totalPages;
  a.hasMore = data.hasMore;
}

async function fetchAdminUserEvents(userId, append = false) {
  const a = state.adminState;
  const params = new URLSearchParams({
    page: String(a.eventsPage),
    limit: '50',
  });
  const res = await fetch(`/api/admin/users/${encodeURIComponent(userId)}/events?${params.toString()}`, {
    credentials: 'same-origin',
  });
  if (!res.ok) throw new Error('events_failed');
  const data = await res.json();
  if (append && a.eventsData) {
    a.eventsData = {
      ...data,
      events: [...a.eventsData.events, ...data.events],
    };
  } else {
    a.eventsData = data;
  }
}

function renderAdminDialog() {
  const dlg = ensureDialog('pdb-admin-dialog', 'pdb-dialog-admin');
  state.adminDialog = dlg;
  dlg.textContent = '';

  const a = state.adminState;
  const body = el('div', { className: 'pdb-dialog-body' });

  if (a.selectedUserId) {
    renderAdminUserDetail(body);
  } else {
    renderAdminUserList(body);
  }

  dlg.append(
    el('div', { className: 'pdb-dialog-wrap' }, [
      el('div', { className: 'pdb-dialog-header' }, [
        el('h2', { className: 'pdb-dialog-title', textContent: tr('adminTitle') }),
        el('button', {
          type: 'button',
          className: 'pdb-dialog-close',
          'aria-label': tr('close'),
          textContent: '×',
          onClick: () => dlg.close(),
        }),
      ]),
      body,
    ])
  );
}

function renderAdminUserList(body) {
  const a = state.adminState;

  if (a.overview) {
    const ov = a.overview;
    const grid = el('div', { className: 'pdb-kpi-grid' });
    for (const [label, val] of [
      [tr('totalUsers'), ov.totalUsers],
      [tr('activeUsers'), ov.activeUsers],
      [tr('revokedUsers'), ov.revokedUsers],
      [tr('linkedUsers'), ov.linkedUsers],
      [tr('totalEvents'), ov.totalEvents],
      [tr('events24h'), ov.events24h],
      [tr('events7d'), ov.events7d],
    ]) {
      grid.append(
        el('div', { className: 'pdb-kpi-card' }, [
          el('div', { className: 'pdb-kpi-label', textContent: label }),
          el('div', { className: 'pdb-kpi-value', textContent: String(val ?? 0) }),
        ])
      );
    }
    body.append(grid);
  }

  let searchTimer = null;
  const searchInput = el('input', {
    type: 'search',
    placeholder: tr('searchPlaceholder'),
    value: a.q,
    'aria-label': tr('searchPlaceholder'),
  });
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(async () => {
      a.q = searchInput.value.trim();
      a.page = 1;
      await reloadAdminList();
    }, 280);
  });

  const statusSelect = el('select', { 'aria-label': tr('statusAll') }, [
    el('option', { value: 'all', textContent: tr('statusAll'), selected: a.status === 'all' }),
    el('option', { value: 'active', textContent: tr('statusActive'), selected: a.status === 'active' }),
    el('option', { value: 'revoked', textContent: tr('statusRevoked'), selected: a.status === 'revoked' }),
  ]);
  statusSelect.addEventListener('change', async () => {
    a.status = statusSelect.value;
    a.page = 1;
    await reloadAdminList();
  });

  const providerSelect = el('select', { 'aria-label': tr('providerAll') }, [
    el('option', { value: 'all', textContent: tr('providerAll'), selected: a.provider === 'all' }),
    el('option', { value: 'google', textContent: tr('providerGoogle'), selected: a.provider === 'google' }),
    el('option', { value: 'line', textContent: tr('providerLine'), selected: a.provider === 'line' }),
    el('option', { value: 'both', textContent: tr('providerBoth'), selected: a.provider === 'both' }),
  ]);
  providerSelect.addEventListener('change', async () => {
    a.provider = providerSelect.value;
    a.page = 1;
    await reloadAdminList();
  });

  const refreshBtn = el('button', {
    type: 'button',
    className: 'pdb-btn',
    textContent: tr('refresh'),
    onClick: () => loadAdminDashboard(),
  });

  body.append(
    el('div', { className: 'pdb-admin-toolbar' }, [
      searchInput,
      statusSelect,
      providerSelect,
      refreshBtn,
    ])
  );

  const from = a.total === 0 ? 0 : (a.page - 1) * a.limit + 1;
  const to = Math.min(a.total, (a.page - 1) * a.limit + a.users.length);
  body.append(
    el('div', { className: 'pdb-admin-meta' }, [
      el('span', { textContent: tr('showingRange', { from, to, total: a.total }) }),
      el('span', { textContent: tr('pageInfo', { page: a.page, totalPages: a.totalPages }) }),
    ])
  );

  if (!a.users.length) {
    body.append(el('div', { className: 'pdb-empty', textContent: tr('noUsersFound') }));
    return;
  }

  const list = el('div', { className: 'pdb-user-list' });
  for (const u of a.users) {
    const badges = el('div', { className: 'pdb-user-badges' });
    const providers = new Set(u.linkedProviders || (u.identities || []).map(i => i.provider));
    if (providers.size === 0 && u.provider) providers.add(u.provider);
    if (providers.has('google')) {
      badges.append(el('span', { className: 'pdb-badge pdb-badge-google', textContent: 'Google' }));
    }
    if (providers.has('line')) {
      badges.append(el('span', { className: 'pdb-badge pdb-badge-line', textContent: 'LINE' }));
    }
    badges.append(
      el('span', {
        className: `pdb-badge ${u.status === 'revoked' ? 'pdb-badge-revoked' : 'pdb-badge-active'}`,
        textContent: u.status === 'revoked' ? tr('statusRevoked') : tr('statusActive'),
      })
    );
    if (u.isOwner) {
      badges.append(el('span', { className: 'pdb-badge pdb-badge-owner', textContent: tr('ownerBadge') }));
    }

    const row = el(
      'div',
      {
        className: 'pdb-user-row',
        tabindex: '0',
        role: 'button',
        onClick: () => openAdminUserDetail(u.id),
        onKeydown: e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openAdminUserDetail(u.id);
          }
        },
      },
      [
        el('div', { className: 'pdb-user-main' }, [
          makeAvatar(u.avatarUrl, u.displayName || u.email, 'pdb-auth-avatar-sm'),
          el('div', { className: 'pdb-user-text' }, [
            el('div', { className: 'pdb-user-name', textContent: u.displayName || u.email || u.id }),
            el('div', { className: 'pdb-user-sub', textContent: u.email || u.id }),
          ]),
        ]),
        badges,
        el('div', { className: 'pdb-user-stats' }, [
          el('div', { textContent: tr('eventsCount', { n: u.eventCount ?? 0 }) }),
          el('div', { textContent: formatDate(u.lastActiveAt) }),
        ]),
      ]
    );
    list.append(row);
  }
  body.append(list);

  const pager = el('div', { className: 'pdb-pager' }, [
    el('div', { className: 'pdb-pager-group' }, [
      el('button', {
        type: 'button',
        className: 'pdb-btn',
        disabled: a.page <= 1,
        textContent: tr('prevPage'),
        onClick: async () => {
          if (a.page <= 1) return;
          a.page -= 1;
          await reloadAdminList();
        },
      }),
      el('button', {
        type: 'button',
        className: 'pdb-btn',
        disabled: a.page >= a.totalPages,
        textContent: tr('nextPage'),
        onClick: async () => {
          if (a.page >= a.totalPages) return;
          a.page += 1;
          await reloadAdminList();
        },
      }),
    ]),
    a.hasMore
      ? el('button', {
          type: 'button',
          className: 'pdb-btn pdb-btn-primary',
          textContent: tr('loadMore'),
          onClick: async () => {
            a.page += 1;
            await fetchAdminUsers(true);
            renderAdminDialog();
          },
        })
      : null,
  ]);
  body.append(pager);
}

function renderAdminUserDetail(body) {
  const a = state.adminState;
  const data = a.eventsData;

  const backBtn = el('button', {
    type: 'button',
    className: 'pdb-btn',
    textContent: tr('backToUsers'),
    onClick: () => {
      a.selectedUserId = null;
      a.eventsData = null;
      a.eventsPage = 1;
      renderAdminDialog();
    },
  });

  if (!data) {
    body.append(backBtn, el('div', { className: 'pdb-empty', textContent: tr('loading') }));
    return;
  }

  const u = data.user;
  const isSelf = state.user && u.id === state.user.id;
  const isProtected = isSelf || u.isOwner;

  const actionGroup = el('div', { className: 'pdb-detail-actions' });
  if (isProtected) {
    actionGroup.append(
      el('span', {
        className: 'pdb-badge pdb-badge-owner',
        textContent: isSelf ? tr('protectedSelf') : tr('protectedOwner'),
      })
    );
  } else if (u.status === 'revoked') {
    actionGroup.append(
      el('button', {
        type: 'button',
        className: 'pdb-btn pdb-btn-primary',
        textContent: tr('restoreBtn'),
        onClick: async () => {
          const res = await fetch(`/api/admin/users/${encodeURIComponent(u.id)}/restore`, {
            method: 'POST',
            credentials: 'same-origin',
          });
          if (res.ok) {
            await Promise.all([fetchAdminOverview(), fetchAdminUsers(false), fetchAdminUserEvents(u.id, false)]);
            renderAdminDialog();
          } else {
            showToast(tr('errorGeneric'), true);
          }
        },
      })
    );
  } else {
    actionGroup.append(
      el('button', {
        type: 'button',
        className: 'pdb-btn pdb-btn-danger',
        textContent: tr('revokeBtn'),
        onClick: async () => {
          const reason = window.prompt(tr('revokePrompt'), '');
          if (reason === null) return;
          const res = await fetch(`/api/admin/users/${encodeURIComponent(u.id)}/revoke`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reason }),
            credentials: 'same-origin',
          });
          if (res.ok) {
            await Promise.all([fetchAdminOverview(), fetchAdminUsers(false), fetchAdminUserEvents(u.id, false)]);
            renderAdminDialog();
          } else {
            showToast(tr('errorGeneric'), true);
          }
        },
      })
    );
  }

  body.append(el('div', { className: 'pdb-detail-header' }, [backBtn, actionGroup]));

  body.append(
    el('div', { className: 'pdb-profile-card' }, [
      makeAvatar(u.avatarUrl, u.displayName || u.email, 'pdb-avatar-lg'),
      el('div', { className: 'pdb-profile-info' }, [
        el('div', { className: 'pdb-profile-name', textContent: u.displayName || u.id }),
        u.email ? el('div', { className: 'pdb-profile-email', textContent: u.email }) : null,
        el('div', {
          className: 'pdb-profile-email',
          textContent: `${tr('loginCount')}: ${u.loginCount || 0} · ${formatDate(u.lastActiveAt)}`,
        }),
        u.status === 'revoked' && u.revokedReason
          ? el('div', {
              className: 'pdb-profile-email',
              textContent: `${tr('revokedReason')}${u.revokedReason}`,
            })
          : null,
      ]),
    ])
  );

  const idChips = el('div', { className: 'pdb-user-badges' });
  for (const id of data.identities || []) {
    idChips.append(
      el('span', {
        className: `pdb-badge ${id.provider === 'google' ? 'pdb-badge-google' : 'pdb-badge-line'}`,
        textContent: `${id.provider.toUpperCase()}: ${id.email || id.displayName || id.providerSub}`,
      })
    );
  }
  body.append(idChips);

  if (Array.isArray(data.summary) && data.summary.length > 0) {
    const chips = el('div', { className: 'pdb-summary-chips' });
    for (const s of data.summary) {
      chips.append(
        el('span', {
          className: 'pdb-summary-chip',
          textContent: `${s.eventType}: ${s.count}`,
        })
      );
    }
    body.append(chips);
  }

  body.append(el('h3', { className: 'pdb-section-title', textContent: tr('activityTitle') }));

  if (!data.events || data.events.length === 0) {
    body.append(el('div', { className: 'pdb-empty', textContent: tr('noEvents') }));
    return;
  }

  const timeline = el('div', { className: 'pdb-timeline' });
  for (const ev of data.events) {
    const detailParts = [ev.eventType];
    if (ev.targetTab) detailParts.push(`[${ev.targetTab}]`);
    if (ev.itemTitle) detailParts.push(ev.itemTitle);
    if (ev.query) detailParts.push(`"${ev.query}"`);
    if (ev.lang) detailParts.push(`(${ev.lang})`);
    timeline.append(
      el('div', { className: 'pdb-event-item' }, [
        el('div', { className: 'pdb-event-left', textContent: detailParts.join(' · ') }),
        el('div', { className: 'pdb-event-time', textContent: formatDate(ev.createdAt) }),
      ])
    );
  }
  body.append(timeline);

  if (data.hasMore) {
    body.append(
      el('div', { className: 'pdb-pager' }, [
        el('button', {
          type: 'button',
          className: 'pdb-btn pdb-btn-primary',
          textContent: tr('loadMore'),
          onClick: async () => {
            a.eventsPage += 1;
            await fetchAdminUserEvents(u.id, true);
            renderAdminDialog();
          },
        }),
      ])
    );
  }
}

async function reloadAdminList() {
  try {
    await fetchAdminUsers(false);
    renderAdminDialog();
  } catch {
    showToast(tr('loadError'), true);
  }
}

async function openAdminUserDetail(userId) {
  const a = state.adminState;
  a.selectedUserId = userId;
  a.eventsPage = 1;
  a.eventsData = null;
  renderAdminDialog();
  try {
    await fetchAdminUserEvents(userId, false);
    renderAdminDialog();
  } catch {
    showToast(tr('loadError'), true);
  }
}

async function loadAdminDashboard() {
  try {
    await Promise.all([fetchAdminOverview(), fetchAdminUsers(false)]);
    renderAdminDialog();
  } catch {
    showToast(tr('loadError'), true);
  }
}

async function openAdminDialog() {
  if (!state.user?.isAdmin) return;
  state.adminState.selectedUserId = null;
  state.adminState.page = 1;
  renderAdminDialog();
  if (!state.adminDialog.open) state.adminDialog.showModal();
  await loadAdminDashboard();
}

// === Non-invasive Usage Tracking (signed-in users only) ===

let trackingInstalled = false;
function installUsageTracking() {
  if (trackingInstalled || isOfflineFileProtocol()) return;
  trackingInstalled = true;

  trackEvent('page_view', { targetTab: getActiveTabId(), meta: { path: location.pathname } });

  document.addEventListener('submit', e => {
    const form = e.target;
    if (form && form.id === 'projectForm') {
      const title = document.getElementById('ixTitle')?.value?.trim() || '';
      trackEvent('create_ixl', { targetTab: 'project', itemTitle: title });
    }
  });

  document.addEventListener('change', e => {
    const target = e.target;
    if (!target) return;
    if (target.id === 'pdb' && target.files?.[0]) {
      trackEvent('inspect_pdb', { targetTab: 'inspect', itemTitle: target.files[0].name });
    } else if (target.id === 'pdrFile' && target.files?.[0]) {
      trackEvent('read_pdb', { targetTab: 'reader', itemTitle: target.files[0].name });
    }
  });

  document.addEventListener('click', e => {
    const btn = e.target?.closest?.('button, a');
    if (!btn) return;

    if (btn.closest('.toolsbar') && btn.id?.endsWith('Tab')) {
      trackEvent('tab_switch', {
        targetTab: btn.id.replace(/Tab$/, ''),
        itemTitle: btn.textContent?.trim() || '',
      });
      return;
    }

    if (btn.classList.contains('language-toggle')) {
      setTimeout(() => {
        trackEvent('lang_switch', { lang: getCurrentLang() });
      }, 20);
      return;
    }

    if (btn.id === 'exportBtn') {
      const title = document.getElementById('book')?.value?.trim() || '';
      trackEvent('export_palmdoc', { targetTab: 'build', itemTitle: title });
      return;
    }

    if (btn.id === 'ix-save' || btn.id === 'pdrBatchGo') {
      trackEvent('batch_export', {
        targetTab: btn.id === 'ix-save' ? 'batch' : 'reader',
        itemTitle: btn.textContent?.trim() || '',
      });
      return;
    }

    const bk = btn.dataset?.bk;
    if (bk && ['epub', 'html', 'excel', 'cho', 'palm', 'sdoc', 'plucker', 'backup'].includes(bk)) {
      const title = document.querySelector('#songbookDesk [data-bk="title"]')?.value?.trim() || '';
      trackEvent('book_export', { targetTab: 'editor', itemTitle: title, meta: { format: bk } });
      return;
    }

    if (btn.id === 'cap-go') {
      trackEvent('capture_web', { targetTab: 'capture' });
      return;
    }

    if (['pdrOpenBook', 'pdrDownload', 'pdrHtml', 'pdrEpub'].includes(btn.id)) {
      const title = document.getElementById('pdrBook')?.textContent?.trim() || '';
      trackEvent('read_pdb', { targetTab: 'reader', itemTitle: title, meta: { action: btn.id } });
      return;
    }

    if (btn.tagName === 'A') {
      const href = btn.getAttribute('href') || '';
      if (href.includes('workbench.zip')) {
        trackEvent('download_workbench', { itemTitle: 'workbench.zip' });
      } else if (href.includes('pdb-workbench-skill.zip')) {
        trackEvent('download_skill', { itemTitle: 'pdb-workbench-skill.zip' });
      }
    }
  });

  window.pdbTrackEvent = trackEvent;
}

function observeLangChanges() {
  const rerender = () => {
    renderHeaderButtons();
    if (state.accountDialog?.open) renderAccountDialog();
    if (state.adminDialog?.open) renderAdminDialog();
  };
  if (typeof MutationObserver !== 'undefined' && document.documentElement) {
    const mo = new MutationObserver(rerender);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
}

async function initAuthAdmin() {
  if (isOfflineFileProtocol()) {
    return;
  }

  handleAuthQueryNotices();
  renderHeaderButtons();
  observeLangChanges();

  try {
    const [cfgRes, meRes] = await Promise.all([
      fetch('/api/auth/config', { credentials: 'same-origin' }).catch(() => null),
      fetch('/api/auth/me', { credentials: 'same-origin' }).catch(() => null),
    ]);

    if (cfgRes && cfgRes.ok) {
      const cfg = await cfgRes.json();
      state.config = {
        googleEnabled: Boolean(cfg.googleEnabled),
        lineEnabled: Boolean(cfg.lineEnabled),
      };
    }

    if (meRes) {
      const me = await meRes.json().catch(() => null);
      if (meRes.status === 403 && me?.revoked) {
        state.user = null;
        showToast(tr('errorRevoked'), true);
      } else if (meRes.ok && me?.authenticated && me.user) {
        state.user = me.user;
      } else {
        state.user = null;
      }
    }
  } catch {
    // Non-blocking: workbench remains usable even if API is unavailable
  }

  state.loaded = true;
  renderHeaderButtons();
  if (state.accountDialog?.open) renderAccountDialog();
  if (state.user) installUsageTracking();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthAdmin, { once: true });
  } else {
    initAuthAdmin();
  }
}
