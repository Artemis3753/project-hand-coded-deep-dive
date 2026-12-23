import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DEEPDIVE_URL });

async function takeGold(player_id, cost) {
    const client = await pool.connect();
    
    try {
        await client.query('BEGIN');
        const result = await client.query(
            'SELECT gold from player WHERE player_id = $1 FOR UPDATE',
            [player_id],
        );
        const currGold = result.rows[0].gold;

        if (currGold < cost) {
            await client.query('ROLLBACK');
            return false;
        }
        const newGold = currGold - cost;
        await client.query(
            'UPDATE player SET gold = $1 WHERE player_id = $2',
            [newGold, player_id]
        );
        await client.query('COMMIT');
        return true;
    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }
}

// const ok = await takeGold(1, 30)
// console.log(ok)

const results = await Promise.all([
    takeGold(1, 100),
    takeGold(1, 100),
]);
console.log(results);

await pool.end();