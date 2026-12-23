import pg from 'pg';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { URL } from 'node:url';

const { Pool } = pg;
let pool;

const loadEnv = async () => {
  try {
    const envUrl = new URL('.env', import.meta.url);
    if (!existsSync(envUrl)) return;
    const envText = await readFile(envUrl, 'utf8');
    for (const line of envText.split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (match && !process.env[match[1]]) {
        process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '').trim();
      }
    }
  } catch {}
};

const getPool = async () => {
  if (!pool) {
    await loadEnv();
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured');
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
  }
  return pool;
};

export const query = async (text, values = []) => {
  return (await getPool()).query(text, values);
};

export const closeDatabase = async () => {
  if (pool) {
    await pool.end();
    pool = null;
  }
};
