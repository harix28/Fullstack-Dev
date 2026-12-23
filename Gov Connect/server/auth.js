import { createHmac, randomBytes, randomUUID, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { query } from './db.js';

const scrypt = promisify(scryptCallback);
const SESSION_LIFETIME_MS = 12 * 60 * 60 * 1000;
const PROFILE_FIELDS = [
  'name', 'state', 'district', 'cityVillage', 'dateOfBirth', 'age', 'gender',
  'category', 'hasDisability', 'education', 'occupation', 'employmentStatus',
  'skills', 'annualIncome', 'familySize', 'profileCompletion', 'preferences', 'avatar',
];

const fail = (status, message) => Object.assign(new Error(message), { status });

const publicUser = (row) => ({
  ...row.data,
  id: row.id,
  email: row.email,
  mobile: row.mobile,
  createdAt: row.created_at,
});

const makeToken = (userId) => {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw fail(500, 'Set JWT_SECRET to a random value with at least 32 characters.');
  }
  const payload = Buffer.from(JSON.stringify({
    sub: userId,
    exp: Date.now() + SESSION_LIFETIME_MS,
  })).toString('base64url');
  const signature = createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
};

export const createAccount = async (body = {}) => {
  const email = String(body.email || '').trim().toLowerCase();
  const mobile = String(body.mobile || '').replace(/\D/g, '');
  const password = String(body.password || '');
  if (!String(body.name || '').trim()) throw fail(400, 'Name is required.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw fail(400, 'Enter a valid email address.');
  if (!/^\d{10}$/.test(mobile)) throw fail(400, 'Enter a valid 10-digit mobile number.');
  if (password.length < 6) throw fail(400, 'Password must be at least 6 characters long.');

  const id = `user_${randomUUID()}`;
  const token = makeToken(id);
  const salt = randomBytes(16).toString('hex');
  const passwordHash = (await scrypt(password, salt, 64)).toString('hex');
  const { password: _password, confirmPassword: _confirmPassword, ...profile } = body;
  const data = { ...profile, name: String(body.name).trim() };

  try {
    const result = await query(
      `INSERT INTO users (id, email, mobile, password_salt, password_hash, data)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb) RETURNING id, email, mobile, data, created_at`,
      [id, email, mobile, salt, passwordHash, JSON.stringify(data)],
    );
    const user = publicUser(result.rows[0]);
    return { user, token };
  } catch (error) {
    if (error.code === '23505') throw fail(409, 'An account with that email or mobile number already exists.');
    throw error;
  }
};

export const loginAccount = async (body = {}) => {
  const identifier = String(body.emailOrMobile || '').trim();
  const password = String(body.password || '');
  if (!identifier || !password) throw fail(400, 'Enter your email or mobile number and password.');

  const digits = identifier.replace(/\D/g, '');
  const result = await query(
    `SELECT id, email, mobile, password_salt, password_hash, data, created_at
     FROM users WHERE lower(email) = lower($1) OR mobile = $2 LIMIT 1`,
    [identifier.toLowerCase(), digits],
  );
  const row = result.rows[0];
  if (!row) throw fail(401, 'Invalid email/mobile or password.');

  const candidate = await scrypt(password, row.password_salt, 64);
  const expected = Buffer.from(row.password_hash, 'hex');
  if (candidate.length !== expected.length || !timingSafeEqual(candidate, expected)) {
    throw fail(401, 'Invalid email/mobile or password.');
  }
  const user = publicUser(row);
  return { user, token: makeToken(user.id) };
};

export const readSession = async (authorization = '') => {
  const [payload, signature, extra] = authorization.replace(/^Bearer\s+/i, '').split('.');
  const secret = process.env.JWT_SECRET;
  if (!secret || !payload || !signature || extra) throw fail(401, 'Please sign in again.');
  const expected = createHmac('sha256', secret).update(payload).digest();
  let received;
  try { received = Buffer.from(signature, 'base64url'); } catch { throw fail(401, 'Please sign in again.'); }
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) throw fail(401, 'Please sign in again.');

  let claims;
  try { claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')); } catch { throw fail(401, 'Please sign in again.'); }
  if (!claims.sub || !Number.isFinite(claims.exp) || claims.exp <= Date.now()) throw fail(401, 'Your session has expired. Please sign in again.');
  const result = await query('SELECT id, email, mobile, data, created_at FROM users WHERE id = $1', [claims.sub]);
  if (!result.rows[0]) throw fail(401, 'Please sign in again.');
  return { user: publicUser(result.rows[0]) };
};

export const updateAccountProfile = async (userId, body = {}) => {
  const data = Object.fromEntries(PROFILE_FIELDS
    .filter((field) => Object.hasOwn(body, field))
    .map((field) => [field, body[field]]));
  const result = await query(
    `UPDATE users SET data = data || $2::jsonb, updated_at = NOW()
     WHERE id = $1 RETURNING id, email, mobile, data, created_at`,
    [userId, JSON.stringify(data)],
  );
  if (!result.rows[0]) throw fail(404, 'Account not found.');
  return publicUser(result.rows[0]);
};
