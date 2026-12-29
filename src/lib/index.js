import { resolve } from 'node:path';
import Database from 'better-sqlite3';
import { ENV } from '$app/env/public';

const DB_PATH = resolve(process.cwd(), 'resources/f1db.db');
let queryCounter = 0;
let DB;

if (ENV == 'dev') {
  DB = new Database(DB_PATH, {
    readonly: true,
    verbose: (sql) => {
      queryCounter++;
      const formatted = sql.replace(/\s+/g, ' ').trim();
      console.log(`[SQL]:${queryCounter} [${formatted}]`);
    },
  });
} else {
  DB = new Database(DB_PATH, {
    readonly: true,
    verbose: () => {
      queryCounter++;
    },
  });
}

process.on('exit', () => {
  console.log(`[SQL] executed ${queryCounter} statements`);
});

export { DB };
