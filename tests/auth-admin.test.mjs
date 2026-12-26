import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

import { onRequest as authHandler } from '../functions/api/auth/[[path]].js';
import { onRequest as usageHandler } from '../functions/api/usage/event.js';
import { onRequest as adminHandler } from '../functions/api/admin/[[path]].js';
import {
  OWNER_ADMIN_EMAIL,
  SESSION_COOKIE,
  createSessionCookie,
  linkOAuthIdentity,
  recordUsageEvent,
  upsertOAuthUser,
} from '../functions/api/_lib/auth.js';

const MIGRATION_SQL = readFileSync(
  new URL('../migrations/0001_auth_usage.sql', import.meta.url),
  'utf8'
);

function createMockD1() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec('PRAGMA foreign_keys = ON;');
  sqlite.exec(MIGRATION_SQL);

  function wrapStatement(sql, bound = []) {
    return {
      sql,
      bound,
      bind(...params) {
        return wrapStatement(sql, params.map(v => (v === undefined ? null : v)));
      },
      async first(col) {
        const stmt = sqlite.prepare(sql);
        const row = stmt.get(...bound);
        if (!row) return null;
        return col ? row[col] : { ...row };
      },
      async all() {
        const stmt = sqlite.prepare(sql);
        const rows = stmt.all(...bound).map(r => ({ ...r }));
        return { results: rows, success: true };
      },
      async run() {
        const stmt = sqlite.prepare(sql);
        const info = stmt.run(...bound);
        return { success: true, meta: { changes: info.changes, last_row_id: info.lastInsertRowid } };
      },
    };
  }

  return {
    sqlite,
    prepare(sql) {
      return wrapStatement(sql);
    },
    async batch(statements) {
      sqlite.exec('BEGIN');
      try {
        const out = [];
        for (const s of statements) {
          out.push(await s.run());
        }
        sqlite.exec('COMMIT');
        return out;
      } catch (err) {
        sqlite.exec('ROLLBACK');
        throw err;
      }
    },
  };
}

function makeEnv(db) {
  return {
    DB: db,
    SESSION_SECRET: 'test-session-secret-0123456789abcdef0123456789abcdef',
    GOOGLE_CLIENT_ID: 'google-client-id-test',
    GOOGLE_CLIENT_SECRET: 'google-client-secret-test',
    LINE_CHANNEL_ID: '2012412693',
    LINE_CHANNEL_SECRET: 'line-channel-secret-test',
  };
}

function cookiePair(setCookieHeader) {
  return String(setCookieHeader || '').split(';')[0];
}

async function callAuth(env, path, { method = 'GET', cookie = '', body = null } = {}) {
  const headers = {};
  if (cookie) headers.Cookie = cookie;
  if (body !== null) headers['Content-Type'] = 'application/json';
  const url = `https://pdb-workbench.pages.dev/api/auth/${path}`;
  const request = new Request(url, {
    method,
    headers,
    body: body !== null ? JSON.stringify(body) : undefined,
  });
  const segments = path.split('?')[0].split('/').filter(Boolean);
  return authHandler({ request, env, params: { path: segments } });
}

async function callUsage(env, { method = 'POST', cookie = '', body = null } = {}) {
  const headers = {};
  if (cookie) headers.Cookie = cookie;
  if (body !== null) headers['Content-Type'] = 'application/json';
  const request = new Request('https://pdb-workbench.pages.dev/api/usage/event', {
    method,
    headers,
    body: body !== null ? JSON.stringify(body) : undefined,
  });
  return usageHandler({ request, env });
}

async function callAdmin(env, path, { method = 'GET', cookie = '', body = null } = {}) {
  const headers = {};
  if (cookie) headers.Cookie = cookie;
  if (body !== null) headers['Content-Type'] = 'application/json';
  const url = `https://pdb-workbench.pages.dev/api/admin/${path}`;
  const request = new Request(url, {
    method,
    headers,
    body: body !== null ? JSON.stringify(body) : undefined,
  });
  const segments = path.split('?')[0].split('/').filter(Boolean);
  return adminHandler({ request, env, params: { path: segments } });
}

test('OAuth start endpoints redirect to Google and LINE with exact callback URLs', async () => {
  const db = createMockD1();
  const env = makeEnv(db);

  const gRes = await callAuth(env, 'google/start');
  assert.equal(gRes.status, 302);
  const gLoc = new URL(gRes.headers.get('Location'));
  assert.equal(gLoc.origin, 'https://accounts.google.com');
  assert.equal(gLoc.searchParams.get('redirect_uri'), 'https://pdb-workbench.pages.dev/api/auth/google/callback');
  assert.ok(gRes.headers.get('Set-Cookie')?.includes('pdb_oauth_state='));

  const lRes = await callAuth(env, 'line/start');
  assert.equal(lRes.status, 302);
  const lLoc = new URL(lRes.headers.get('Location'));
  assert.equal(lLoc.origin, 'https://access.line.me');
  assert.equal(lLoc.searchParams.get('redirect_uri'), 'https://pdb-workbench.pages.dev/api/auth/line/callback');
  assert.ok(lRes.headers.get('Set-Cookie')?.includes('pdb_oauth_state='));
});

test('/api/auth/me and /api/auth/logout lifecycle', async () => {
  const db = createMockD1();
  const env = makeEnv(db);

  const anonRes = await callAuth(env, 'me');
  assert.equal(anonRes.status, 200);
  const anonJson = await anonRes.json();
  assert.equal(anonJson.authenticated, false);
  assert.equal(anonJson.user, null);

  const { user } = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-100',
    email: 'saint@example.com',
    displayName: '測試聖徒',
    avatarUrl: 'https://example.com/a.png',
  });
  const req = new Request('https://pdb-workbench.pages.dev/api/auth/me');
  const setCookie = await createSessionCookie(user, req, env);
  const cookie = cookiePair(setCookie);

  const meRes = await callAuth(env, 'me', { cookie });
  assert.equal(meRes.status, 200);
  const meJson = await meRes.json();
  assert.equal(meJson.authenticated, true);
  assert.equal(meJson.user.id, user.id);
  assert.equal(meJson.user.email, 'saint@example.com');
  assert.deepEqual(meJson.user.linkedProviders, ['google']);
  assert.equal(meJson.user.isAdmin, false);

  const logoutRes = await callAuth(env, 'logout', { method: 'POST', cookie });
  assert.equal(logoutRes.status, 200);
  assert.ok(logoutRes.headers.get('Set-Cookie')?.includes(`${SESSION_COOKIE}=;`));
});

test('Bidirectional Google <-> LINE linking with automatic atomic merge & unlink guard', async () => {
  const db = createMockD1();
  const env = makeEnv(db);
  const req = new Request('https://pdb-workbench.pages.dev/');

  // Create separate Google account and LINE account
  const { user: googleUser } = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-merge-1',
    email: 'sister@example.com',
    displayName: '姊妹 Google',
    avatarUrl: 'https://example.com/g.png',
  });
  const { user: lineUser } = await upsertOAuthUser(env, {
    provider: 'line',
    providerSub: 'l-merge-1',
    email: null,
    displayName: '姊妹 LINE',
    avatarUrl: 'https://example.com/l.png',
  });

  await recordUsageEvent(env, googleUser.id, { eventType: 'create_ixl', targetTab: 'project', itemTitle: '專案A' });
  await recordUsageEvent(env, lineUser.id, { eventType: 'export_palmdoc', targetTab: 'build', itemTitle: '書報B' });

  const lineCookie = cookiePair(await createSessionCookie(lineUser, req, env));

  // Cannot unlink last login method
  const failUnlink = await callAuth(env, 'unlink', {
    method: 'POST',
    cookie: lineCookie,
    body: { provider: 'line' },
  });
  assert.equal(failUnlink.status, 400);
  const failBody = await failUnlink.json();
  assert.equal(failBody.error, 'cannot_unlink_last_provider');

  // Link LINE into Google account -> triggers atomic merge
  const mergeResult = await linkOAuthIdentity(env, googleUser.id, {
    provider: 'line',
    providerSub: 'l-merge-1',
    email: null,
    displayName: '姊妹 LINE',
    avatarUrl: 'https://example.com/l.png',
  });
  assert.equal(mergeResult.ok, true);
  assert.equal(mergeResult.merged, true);
  assert.equal(mergeResult.user.id, googleUser.id);
  assert.equal(mergeResult.user.login_count, 2);

  // Secondary user must be marked merged_into = googleUser.id
  const secondaryRow = await db.prepare('SELECT merged_into, session_version FROM users WHERE id = ?').bind(lineUser.id).first();
  assert.equal(secondaryRow.merged_into, googleUser.id);
  assert.ok(secondaryRow.session_version >= 2);

  // Secondary's old session cookie is immediately invalidated
  const oldLineMe = await callAuth(env, 'me', { cookie: lineCookie });
  const oldLineMeJson = await oldLineMe.json();
  assert.equal(oldLineMeJson.authenticated, false);

  // Usage events from both accounts now belong to primary user
  const eventsCount = await db.prepare('SELECT COUNT(*) AS cnt FROM usage_events WHERE user_id = ?').bind(googleUser.id).first();
  assert.ok(Number(eventsCount.cnt) >= 2);

  // Unlink LINE now succeeds because Google remains
  const googleCookie = cookiePair(await createSessionCookie(mergeResult.user, req, env));
  const okUnlink = await callAuth(env, 'unlink', {
    method: 'POST',
    cookie: googleCookie,
    body: { provider: 'line' },
  });
  assert.equal(okUnlink.status, 200);
  const okUnlinkJson = await okUnlink.json();
  assert.deepEqual(okUnlinkJson.user.linkedProviders, ['google']);

  // Attempting to unlink remaining Google fails
  const secondFail = await callAuth(env, 'unlink', {
    method: 'POST',
    cookie: googleCookie,
    body: { provider: 'google' },
  });
  assert.equal(secondFail.status, 400);
});

test('Usage tracking endpoint records valid events and rejects invalid/anonymous', async () => {
  const db = createMockD1();
  const env = makeEnv(db);
  const req = new Request('https://pdb-workbench.pages.dev/');

  const anonRes = await callUsage(env, { body: { eventType: 'tab_switch', targetTab: 'reader' } });
  assert.equal(anonRes.status, 401);

  const { user } = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-usage-1',
    email: 'reader@example.com',
    displayName: '讀者',
  });
  const cookie = cookiePair(await createSessionCookie(user, req, env));

  const badRes = await callUsage(env, { cookie, body: { eventType: 'not_a_real_event' } });
  assert.equal(badRes.status, 400);

  const okRes = await callUsage(env, {
    cookie,
    body: { eventType: 'read_pdb', targetTab: 'reader', itemTitle: '生命讀經.pdb', lang: 'zh-TW' },
  });
  assert.equal(okRes.status, 200);

  const row = await db.prepare('SELECT * FROM usage_events WHERE user_id = ? ORDER BY id DESC LIMIT 1').bind(user.id).first();
  assert.equal(row.event_type, 'read_pdb');
  assert.equal(row.target_tab, 'reader');
  assert.equal(row.item_title, '生命讀經.pdb');
});

test('Admin Console: owner guard, 1 person = 1 row, >500-row pagination, timeline, revoke/restore', async () => {
  const db = createMockD1();
  const env = makeEnv(db);
  const req = new Request('https://pdb-workbench.pages.dev/');

  const { user: owner } = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-owner',
    email: OWNER_ADMIN_EMAIL,
    displayName: 'Isaiah',
  });
  const ownerCookie = cookiePair(await createSessionCookie(owner, req, env));

  const { user: regular } = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-reg',
    email: 'member@example.com',
    displayName: '一般成員',
  });
  const regularCookie = cookiePair(await createSessionCookie(regular, req, env));

  // Non-owner blocked from admin endpoints
  const forbidden = await callAdmin(env, 'overview', { cookie: regularCookie });
  assert.equal(forbidden.status, 403);

  // Create a merged user pair to verify 1 person = 1 row (merged_into IS NULL)
  const { user: secondary } = await upsertOAuthUser(env, {
    provider: 'line',
    providerSub: 'l-reg-sec',
    displayName: '一般成員 LINE',
  });
  await linkOAuthIdentity(env, regular.id, {
    provider: 'line',
    providerSub: 'l-reg-sec',
    displayName: '一般成員 LINE',
  });

  // Overview counts only non-merged users (owner + regular = 2)
  const ovRes = await callAdmin(env, 'overview', { cookie: ownerCookie });
  assert.equal(ovRes.status, 200);
  const ov = await ovRes.json();
  assert.equal(ov.totalUsers, 2);
  assert.equal(ov.linkedUsers, 1);

  // Provider=both filter returns only regular user with both badges
  const bothRes = await callAdmin(env, 'users?provider=both', { cookie: ownerCookie });
  const bothJson = await bothRes.json();
  assert.equal(bothJson.total, 1);
  assert.equal(bothJson.users[0].id, regular.id);
  assert.deepEqual(bothJson.users[0].linkedProviders.sort(), ['google', 'line']);

  // Owner cannot revoke self
  const selfRevoke = await callAdmin(env, `users/${owner.id}/revoke`, {
    method: 'POST',
    cookie: ownerCookie,
    body: { reason: 'test' },
  });
  assert.ok(selfRevoke.status === 400 || selfRevoke.status === 403);

  // Revoke regular user -> immediately invalidates session
  const revokeRes = await callAdmin(env, `users/${regular.id}/revoke`, {
    method: 'POST',
    cookie: ownerCookie,
    body: { reason: '違規測試' },
  });
  assert.equal(revokeRes.status, 200);

  const revokedMe = await callAuth(env, 'me', { cookie: regularCookie });
  const revokedMeJson = await revokedMe.json();
  assert.equal(revokedMeJson.authenticated, false);
  assert.equal(revokedMeJson.revoked, true);

  const revokedUsage = await callUsage(env, {
    cookie: regularCookie,
    body: { eventType: 'tab_switch', targetTab: 'batch' },
  });
  assert.equal(revokedUsage.status, 403);

  // Restore regular user
  const restoreRes = await callAdmin(env, `users/${regular.id}/restore`, {
    method: 'POST',
    cookie: ownerCookie,
  });
  assert.equal(restoreRes.status, 200);
  const restoredRow = await db.prepare('SELECT status, revoked_at FROM users WHERE id = ?').bind(regular.id).first();
  assert.equal(restoredRow.status, 'active');
  assert.equal(restoredRow.revoked_at, null);

  // Pagination beyond 500 rows (no 500-row cap)
  const now = new Date().toISOString();
  const insertStmt = db.sqlite.prepare(
    'INSERT INTO users (id, provider, provider_sub, email, display_name, status, session_version, login_count, created_at, last_login_at, last_active_at, merged_into) VALUES (?, ?, ?, ?, ?, ?, 1, 1, ?, ?, ?, NULL)'
  );
  db.sqlite.exec('BEGIN');
  for (let i = 0; i < 518; i++) {
    insertStmt.run(`bulk-${i}`, 'google', `sub-bulk-${i}`, `bulk${i}@example.com`, `Bulk ${i}`, 'active', now, now, now);
  }
  db.sqlite.exec('COMMIT');

  const page3Res = await callAdmin(env, 'users?page=3&limit=200', { cookie: ownerCookie });
  assert.equal(page3Res.status, 200);
  const page3 = await page3Res.json();
  assert.equal(page3.total, 520);
  assert.equal(page3.users.length, 120);

  // Per-user usage timeline
  await recordUsageEvent(env, regular.id, { eventType: 'inspect_pdb', targetTab: 'inspect', itemTitle: 'sample.pdb' });
  const tlRes = await callAdmin(env, `users/${regular.id}/events?page=1&limit=20`, { cookie: ownerCookie });
  assert.equal(tlRes.status, 200);
  const tl = await tlRes.json();
  assert.ok(tl.total >= 1);
  assert.equal(tl.events[0].eventType, 'inspect_pdb');
});
