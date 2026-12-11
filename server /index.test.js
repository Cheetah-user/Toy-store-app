const request = require('supertest');
const app = require('./index');
const pool = require('./db');

describe('Toy Store API', () => {

    it('GET /api/toys returns a list of toys', async () => {
        const res = await request(app).get('/api/toys');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
    
    it('GET /api/toys/9999 returns 404 when toy is not found', async () => {
        const res = await request(app).get('/api/toys/9999');
        expect(res.statusCode).toBe(404);
    });

    it('POST /api/signup returns 400 when fields are missing', async () => {
        const res = await request(app).post('/api/signup').send({username: ''});
        expect(res.statusCode).toBe(400);
    });

    it('POST /api/checkout returns 401 without token', async () => {
        const res = await request(app).post('/api/checkout').send({});
        expect(res.statusCode).toBe(401);
    })
});

afterAll(async () => {
    await pool.end();
});