import { resolve } from 'node:path';
import Database from 'better-sqlite3';

const DB_PATH = resolve(process.cwd(), 'resources/f1db.db');
let queryCounter = 0;

const DB = new Database(DB_PATH, {
  readonly: true,
  verbose: (sql) => {
    queryCounter++;
    const formatted = sql.replace(/\s+/g, ' ').trim();
    console.log(`[SQL]:${queryCounter} [${formatted}]`);
  },
});

process.on('exit', () => {
  console.log(`[SQL] executed ${queryCounter} statements`);
});

export { DB };
