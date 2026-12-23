import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DEEPDIVE_URL });

async function takeGold(player_id, cost) {
    const result = await pool.query (
        'SELECT gold from player WHERE player_id = $1',
        [player_id],
    );
    const currGold = result.rows[0].gold;

    if (currGold < cost) {
        return false;
        }
    const newGold = currGold - cost;
    await pool.query(
        'UPDATE player SET gold = $1 WHERE player_id = $2',
        [newGold, player_id]
    );
    return true;
}

// const ok = await takeGold(1, 30)
// console.log(ok)

const results = await Promise.all([
    takeGold(1, 100),
    takeGold(1, 100),
]);
console.log(results);

await pool.end();