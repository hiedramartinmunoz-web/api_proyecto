const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'API Proyecto',
    version: '1.0.0',
    description: 'Documentación interactiva de la API (Auth, Tasks y Challenges)',
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Servidor local de desarrollo',
    },
  ],
  tags: [
    { name: 'Auth', description: 'Registro, inicio y cierre de sesión' },
    { name: 'Tasks', description: 'Gestión de tareas de usuario' },
    { name: 'Challenges', description: 'Consulta y resolución de desafíos' },
  ],
  paths: {
    // ==================== AUTH ====================
    '/api/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Registrar un nuevo usuario',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['nombre_usuario', 'email', 'contraseña'],
                properties: {
                  nombre_usuario: { type: 'string', minLength: 3, maxLength: 30, example: 'daniel' },
                  email: { type: 'string', format: 'email', maxLength: 100, example: 'daniel@daw.es' },
                  contraseña: { type: 'string', minLength: 6, maxLength: 100, example: 'password123' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Usuario registrado correctamente' },
          400: { description: 'Error de validación en los datos enviados' },
        },
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Iniciar sesión',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'contraseña'],
                properties: {
                  email: { type: 'string', format: 'email', example: 'daniel@daw.es' },
                  contraseña: { type: 'string', example: 'password123' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Inicio de sesión exitoso' },
          400: { description: 'Datos inválidos' },
          401: { description: 'Credenciales incorrectas' },
        },
      },
    },
    '/api/auth/logout': {
      post: {
        tags: ['Auth'],
        summary: 'Cerrar sesión',
        responses: {
          200: { description: 'Sesión cerrada correctamente' },
        },
      },
    },

    // ==================== TASKS ====================
    '/api/tasks': {
      get: {
        tags: ['Tasks'],
        summary: 'Obtener todas las tareas de un usuario',
        parameters: [
          {
            name: 'id_usuario',
            in: 'query',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'ID del usuario del que se quieren listar las tareas',
          },
        ],
        responses: {
          200: { description: 'Lista de tareas obtenida correctamente' },
          400: { description: 'El id_usuario es obligatorio y debe ser válido' },
        },
      },
      post: {
        tags: ['Tasks'],
        summary: 'Crear una nueva tarea',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['id_usuario', 'titulo'],
                properties: {
                  id_usuario: { type: 'integer', example: 1 },
                  titulo: { type: 'string', maxLength: 200, example: 'Configurar Swagger' },
                  descripcion: { type: 'string', maxLength: 2000, example: 'Documentar todas las rutas de la API' },
                  fecha_limite: { type: 'string', format: 'date-time', nullable: true, example: '2026-12-31T23:59:59.000Z' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Tarea creada correctamente' },
          400: { description: 'Error de validación en los datos enviados' },
        },
      },
    },
    '/api/tasks/{id}': {
      patch: {
        tags: ['Tasks'],
        summary: 'Actualizar una tarea existente',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'ID de la tarea a actualizar',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  titulo: { type: 'string', maxLength: 200, example: 'Título actualizado' },
                  descripcion: { type: 'string', maxLength: 2000, example: 'Nueva descripción' },
                  fecha_limite: { type: 'string', format: 'date-time', nullable: true, example: '2026-12-31T23:59:59.000Z' },
                  completada: { type: 'boolean', example: true },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Tarea actualizada correctamente' },
          400: { description: 'Error de validación' },
          404: { description: 'Tarea no encontrada' },
        },
      },
      delete: {
        tags: ['Tasks'],
        summary: 'Eliminar una tarea',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'ID de la tarea a eliminar',
          },
        ],
        responses: {
          200: { description: 'Tarea eliminada correctamente' },
          404: { description: 'Tarea no encontrada' },
        },
      },
    },

    // ==================== CHALLENGES ====================
    '/api/challenges': {
      get: {
        tags: ['Challenges'],
        summary: 'Obtener todos los desafíos disponibles',
        responses: {
          200: { description: 'Lista de desafíos obtenida' },
        },
      },
    },
    '/api/challenges/mine': {
      get: {
        tags: ['Challenges'],
        summary: 'Obtener los desafíos del usuario',
        parameters: [
          {
            name: 'id_usuario',
            in: 'query',
            required: false,
            schema: { type: 'integer', example: 1 },
            description: 'ID del usuario (si aplica filtro por usuario)',
          },
        ],
        responses: {
          200: { description: 'Desafíos del usuario obtenidos' },
        },
      },
    },
    '/api/challenges/{id}': {
      get: {
        tags: ['Challenges'],
        summary: 'Obtener un desafío por su ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'ID del desafío',
          },
        ],
        responses: {
          200: { description: 'Desafío encontrado' },
          404: { description: 'Desafío no encontrado' },
        },
      },
    },
    '/api/challenges/{id}/complete': {
      post: {
        tags: ['Challenges'],
        summary: 'Completar un desafío enviando una respuesta',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 },
            description: 'ID del desafío a completar',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['respuesta'],
                properties: {
                  respuesta: { type: 'string', minLength: 1, maxLength: 500, example: 'console.log("Hola mundo");' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Desafío completado correctamente' },
          400: { description: 'La respuesta es obligatoria o inválida' },
          404: { description: 'Desafío no encontrado' },
        },
      },
    },
  },
};

export default swaggerDocument;