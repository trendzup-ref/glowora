const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
const config = require('../config');

let sqliteAdapter = null;
let pgAdapter = null;

function translateSqlForPostgres(sql) {
  let out = String(sql || '');
  if (/^\s*INSERT\s+OR\s+IGNORE\s+INTO\s+/i.test(out)) {
    out = out.replace(/^\s*INSERT\s+OR\s+IGNORE\s+INTO\s+/i, 'INSERT INTO ');
    if (!/\bON\s+CONFLICT\b/i.test(out)) {
      out = out.replace(/;\s*$/, '') + ' ON CONFLICT DO NOTHING';
    }
  }

  let paramIndex = 0;
  let result = '';
  let inSingleQuote = false;
  for (let i = 0; i < out.length; i++) {
    const ch = out[i];
    if (ch === "'") {
      if (inSingleQuote && out[i + 1] === "'") {
        result += "''";
        i++;
        continue;
      }
      inSingleQuote = !inSingleQuote;
      result += ch;
      continue;
    }
    if (ch === '?' && !inSingleQuote) {
      paramIndex += 1;
      result += `$${paramIndex}`;
      continue;
    }
    result += ch;
  }
  return result;
}

function createPgQueryWrapper(executor, serialize = false) {
  let queue = Promise.resolve();
  const runSerialized = (fn) => {
    if (!serialize) return fn();
    const next = queue.then(fn, fn);
    queue = next.catch(() => {});
    return next;
  };

  return {
    isPostgres: true,
    prepare(sql) {
      const pgSql = translateSqlForPostgres(sql);
      return {
        async get(...params) {
          const res = await runSerialized(() => executor.query(pgSql, params));
          return res.rows[0] || undefined;
        },
        async all(...params) {
          const res = await runSerialized(() => executor.query(pgSql, params));
          return res.rows;
        },
        async run(...params) {
          const res = await runSerialized(() => executor.query(pgSql, params));
          return { changes: res.rowCount || 0 };
        }
      };
    },
    async exec(sql) {
      await runSerialized(() => executor.query(String(sql)));
    }
  };
}

function normalizePgConnectionString(rawUrl) {
  const str = String(rawUrl || '').trim();
  if (!str) return str;
  if (/sslmode=/i.test(str) && !/uselibpqcompat=/i.test(str)) {
    return str + (str.includes('?') ? '&' : '?') + 'uselibpqcompat=true';
  }
  return str;
}

function getPgPool() {
  if (!config.DATABASE_URL) {
    const err = new Error('Cloud PostgreSQL database is not configured. Set DATABASE_URL in environment variables.');
    err.statusCode = 503;
    throw err;
  }
  if (!globalThis.__gloworaPgPool) {
    const connStr = normalizePgConnectionString(config.DATABASE_URL);
    const needsSsl = config.DB_SSL && !/localhost|127\.0\.0\.1/i.test(connStr);
    globalThis.__gloworaPgPool = new Pool({
      connectionString: connStr,
      max: 5,
      idleTimeoutMillis: 15000,
      connectionTimeoutMillis: 10000,
      ssl: needsSsl ? { rejectUnauthorized: false } : undefined
    });
  }
  return globalThis.__gloworaPgPool;
}

function getSqliteAdapter() {
  if (sqliteAdapter) return sqliteAdapter;
  if (config.IS_VERCEL) {
    const err = new Error('Cloud PostgreSQL database is required in Vercel production. Set DATABASE_URL in Vercel Environment Variables.');
    err.statusCode = 503;
    throw err;
  }

  const { DatabaseSync } = require('node:sqlite');
  const dbDir = path.dirname(config.DB_PATH);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }
  const rawDb = new DatabaseSync(config.DB_PATH);
  rawDb.exec('PRAGMA journal_mode = WAL;');
  rawDb.exec('PRAGMA foreign_keys = ON;');

  sqliteAdapter = {
    isPostgres: false,
    _raw: rawDb,
    prepare(sql) {
      const stmt = rawDb.prepare(sql);
      return {
        async get(...params) {
          return stmt.get(...params);
        },
        async all(...params) {
          return stmt.all(...params);
        },
        async run(...params) {
          return stmt.run(...params);
        }
      };
    },
    async exec(sql) {
      rawDb.exec(sql);
    },
    async close() {
      rawDb.close();
      sqliteAdapter = null;
    }
  };
  return sqliteAdapter;
}

function getDb() {
  if (config.USE_POSTGRES) {
    if (!pgAdapter) {
      const pool = getPgPool();
      pgAdapter = {
        ...createPgQueryWrapper(pool),
        _pool: pool,
        async close() {
          if (globalThis.__gloworaPgPool) {
            await globalThis.__gloworaPgPool.end();
            globalThis.__gloworaPgPool = null;
          }
          pgAdapter = null;
        }
      };
    }
    return pgAdapter;
  }
  return getSqliteAdapter();
}

async function withTransaction(db, fn) {
  if (db.isPostgres) {
    const client = await db._pool.connect();
    const tx = createPgQueryWrapper(client, true);
    try {
      await client.query('BEGIN');
      const result = await fn(tx);
      await client.query('COMMIT');
      return result;
    } catch (err) {
      try {
        await client.query('ROLLBACK');
      } catch (_) {
        // Ignore rollback errors
      }
      throw err;
    } finally {
      client.release();
    }
  }

  await db.exec('BEGIN IMMEDIATE');
  try {
    const result = await fn(db);
    await db.exec('COMMIT');
    return result;
  } catch (err) {
    try {
      await db.exec('ROLLBACK');
    } catch (_) {
      // Ignore rollback errors
    }
    throw err;
  }
}

async function closeDb() {
  if (pgAdapter) {
    await pgAdapter.close();
  }
  if (sqliteAdapter) {
    await sqliteAdapter.close();
  }
}

module.exports = { getDb, withTransaction, closeDb };
