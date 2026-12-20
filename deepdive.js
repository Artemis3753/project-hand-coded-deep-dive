import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DEEPDIVE_URL });

const result = await pool.query('SELECT gold FROM player WHERE player_id = $1', [1]);

console.log(result.rows[0].gold);

await pool.end();