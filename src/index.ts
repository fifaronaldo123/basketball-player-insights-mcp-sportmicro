import express from 'express';
import { getPlayer } from './client';

const app = express();

app.get('/player/:id', async (req, res) => {
    try {
        const playerId = req.params.id;
        const playerData = await getPlayer(playerId);
        res.json(playerData);
    } catch (error) {
        res.status(500).send('Error fetching player data');
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});