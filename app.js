import express from 'express';
import { upgradeGear } from './deepdive.js';

const app = express();

app.post('/players/:playerId/upgrade', async (req, res) => {
    try {
    const result = await upgradeGear(req.params.playerId);
    res.status(200).json({result});
} catch (err) {
    if (!err.status) throw err;
    res.status(err.status).json({reason: err.message});
}
});

app.listen(3000, () => console.log('deepdive - listening on 3000'));

