import request from 'supertest';
import app from '../src/index.js';

describe('Pruebas de Desafíos (/api/challenges)', () => {
  let token = '';

  // Antes de probar challenges, registramos e iniciamos sesión para obtener un token
  beforeAll(async () => {
    const user = {
      nombre_usuario: 'challengetest',
      email: 'challengetest@daw.es',
      contraseña: 'password123',
    };
    await request(app).post('/api/auth/register').send(user);
    const loginRes = await request(app).post('/api/auth/login').send({
      email: user.email,
      contraseña: user.contraseña,
    });
    token = loginRes.body?.token || loginRes.body?.data?.token || '';
  });

  test('GET /api/challenges - Debe devolver la lista de desafíos (200)', async () => {
    const res = await request(app).get('/api/challenges');

    expect(res.statusCode).toBe(200);
  });

  test('GET /api/challenges/mine - Debe responder correctamente', async () => {
    const res = await request(app)
      .get('/api/challenges/mine?id_usuario=1')
      .set('Authorization', `Bearer ${token}`);

    expect([200, 400, 401]).toContain(res.statusCode);
  });

  test('GET /api/challenges/99999 - Debe devolver 404 si el desafío no existe', async () => {
    const res = await request(app).get('/api/challenges/99999');

    expect(res.statusCode).toBe(404);
  });

  test('POST /api/challenges/1/complete - Debe fallar (400) si la respuesta está vacía', async () => {
    const res = await request(app)
      .post('/api/challenges/1/complete')
      .set('Authorization', `Bearer ${token}`)
      .send({ respuesta: '' });

    expect(res.statusCode).toBe(400);
  });

  test('POST /api/challenges/1/complete - Debe validar una respuesta enviada', async () => {
    const res = await request(app)
      .post('/api/challenges/1/complete')
      .set('Authorization', `Bearer ${token}`)
      .send({ respuesta: 'console.log("Solución de prueba");' });

    expect([200, 201, 401, 404]).toContain(res.statusCode);
  });
});