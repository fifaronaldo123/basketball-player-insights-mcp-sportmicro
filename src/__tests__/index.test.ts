import request from 'supertest';
import app from '../index';

describe('Basic server test', () => {
    it('responds to /player/:id', async () => {
        const response = await request(app).get('/player/1');
        expect(response.status).toBe(200);
        // Add additional checks based on the expected data
    });
});