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

// const results = await Promise.all([
//     takeGold(1, 100),
//     takeGold(1, 100),
// ]);
// console.log(results);

const goldCost = 30;
const materialCost = 1;
const successRate = 50;

export async function upgradeGear(player_id) {
    const client = await pool.connect();

    try {
        await client.query('BEGIN');
        const result = await client.query(
            'SELECT gold, material FROM player WHERE player_id = $1 FOR UPDATE',
            [player_id],
        );
        if (result.rowCount === 0) {
            const err = new Error('player_not_found');
            err.status = 404;
            throw err;
        }
        
        const { gold, material } = result.rows[0];

        if (gold < goldCost || material < materialCost) {
            const err = new Error('not_enough_resources');
            err.status = 409;
            throw err;
        }
        await client.query(
        'UPDATE player SET gold = gold - $1, material = material - $2 WHERE player_id = $3',
        [goldCost, materialCost, player_id],
        );

        const isSuccess = Math.random() * 100 < successRate;
        if (isSuccess) {
            await client.query(
                'UPDATE player SET upgrade_level = upgrade_level + 1 WHERE player_id = $1',
                [player_id],
            );
        } else {
            // 0단계는 내릴 곳이 없다. 조건이 없으면 CHECK에 걸려 차감까지 rollback된다.
            await client.query(
                'UPDATE player SET upgrade_level = upgrade_level - 1 WHERE player_id = $1 AND upgrade_level > 0',
                [player_id],
            );
        }
        await client.query('COMMIT');
        return isSuccess ? 'success' : 'failed';
    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    }
    finally {
        client.release();
    }
}


