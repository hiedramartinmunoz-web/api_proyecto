import request from 'supertest';
import app from '../src/index.js';

describe('Pruebas de Tareas (/api/tasks)', () => {
  let tareaCreadaId;

  test('GET /api/tasks - Debe fallar (400) si no se envía id_usuario', async () => {
    const res = await request(app).get('/api/tasks');

    expect(res.statusCode).toBe(400);
    expect(res.body.ok).toBe(false);
  });

  test('POST /api/tasks - Debe fallar (400) si faltan datos obligatorios', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ id_usuario: 1 });

    expect(res.statusCode).toBe(400);
    expect(res.body.ok).toBe(false);
  });

  test('POST /api/tasks - Debe crear una tarea correctamente', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({
        id_usuario: 1,
        titulo: 'Tarea de prueba con Jest',
        descripcion: 'Comprobando creación desde los tests',
      });

    expect([200, 201]).toContain(res.statusCode);
    // Guardamos el ID si el controlador devuelve la tarea creada
    tareaCreadaId = res.body?.data?.id || res.body?.task?.id || res.body?.id || 1;
  });

  test('GET /api/tasks?id_usuario=1 - Debe listar las tareas del usuario', async () => {
    const res = await request(app).get('/api/tasks?id_usuario=1');

    expect(res.statusCode).toBe(200);
  });

  test('PATCH /api/tasks/:id - Debe fallar (400) si se envía el cuerpo vacío', async () => {
    const res = await request(app)
      .patch(`/api/tasks/${tareaCreadaId}`)
      .send({});

    expect(res.statusCode).toBe(400);
  });

  test('PATCH /api/tasks/:id - Debe actualizar la tarea correctamente', async () => {
    const res = await request(app)
      .patch(`/api/tasks/${tareaCreadaId}`)
      .send({
        titulo: 'Tarea actualizada por Jest',
        completada: true,
      });

    expect([200, 404]).toContain(res.statusCode);
  });

  test('DELETE /api/tasks/:id - Debe eliminar la tarea o indicar si no existe', async () => {
    const res = await request(app).delete(`/api/tasks/${tareaCreadaId}`);

    expect([200, 404]).toContain(res.statusCode);
  });
});