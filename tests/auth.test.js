import request from 'supertest';
import app from '../src/index.js';

describe('Pruebas de Autenticación (/api/auth)', () => {
  const usuarioPrueba = {
    nombre_usuario: 'usuariotest',
    email: 'usuariotest@daw.es',
    contraseña: 'password123',
  };

  let token = '';

  test('POST /api/auth/register - Debe fallar (400) si faltan campos obligatorios', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'incompleto@daw.es' });

    expect(res.statusCode).toBe(400);
    expect(res.body.ok).toBe(false);
  });

  test('POST /api/auth/register - Debe registrar un usuario correctamente', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(usuarioPrueba);

    expect([200, 201]).toContain(res.statusCode);
  });

  test('POST /api/auth/login - Debe fallar (400) si el email no es válido', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'correo-malo', contraseña: 'password123' });

    expect(res.statusCode).toBe(400);
  });

  test('POST /api/auth/login - Debe iniciar sesión con credenciales válidas', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: usuarioPrueba.email,
        contraseña: usuarioPrueba.contraseña,
      });

    expect([200, 201]).toContain(res.statusCode);
    token = res.body?.token || res.body?.data?.token || '';
  });

  test('POST /api/auth/logout - Debe gestionar el cierre de sesión', async () => {
    const res = await request(app)
      .post('/api/auth/logout')
      .set('Authorization', `Bearer ${token}`)
      .send({ token });

    expect([200, 400, 401]).toContain(res.statusCode);
  });
});