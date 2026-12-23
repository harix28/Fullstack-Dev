import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { closeDatabase, query } from './db.js';

const serverDir = dirname(fileURLToPath(import.meta.url));
const projectDir = resolve(serverDir, '..');

const readJson = async (name) => JSON.parse(
  await readFile(resolve(projectDir, 'knowledge', name), 'utf8'),
);

const seedTable = async (table, rows) => {
  for (const item of rows) {
    if (!item?.id) continue;
    await query(
      `INSERT INTO ${table} (id, data) VALUES ($1, $2::jsonb)
       ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
      [item.id, JSON.stringify(item)],
    );
  }
  console.log(`Seeded ${rows.length} ${table}.`);
};

try {
  const schemes = await readJson('schemes.json');
  const jobs = await readJson('jobs.json');
  await seedTable('schemes', schemes);
  await seedTable('jobs', jobs);
} catch (error) {
  console.error('Catalogue seed failed:', error.message);
  process.exitCode = 1;
} finally {
  await closeDatabase();
}
