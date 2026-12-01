import {
  findUserByEmail,
  findUserByUsername,
  createUser,
  createSession,
  deleteSession,
} from '../models/auth.model.js'; //Importación de las funciones del modelo de autenticación para interactuar con los datos de usuarios y sesiones

// Controladores de autenticación: register, login y logout
export const register = async (req, res, next) => {
  try {
    const { nombre_usuario, email, contraseña } = req.body;

    // Validación de existencia de email y nombre de usuario
    const existingEmail = await findUserByEmail(email);
    if (existingEmail) {
      const err = new Error('El email ya está registrado');
      err.statusCode = 409;
      return next(err);
    } 

    // Validación de existencia de nombre de usuario
    const existingUsername = await findUserByUsername(nombre_usuario);
    if (existingUsername) {
      const err = new Error('El nombre de usuario ya está en uso');
      err.statusCode = 409;
      return next(err);
    }
 
// Creación del nuevo usuario
    const user = await createUser({ nombre_usuario, email, contraseña });

    // Respuesta exitosa con los datos del usuario registrado
    return res.status(201).json({
      ok: true,
      message: 'Usuario registrado correctamente',
      data: {
        id_usuario: user.id_usuario,
        nombre_usuario: user.nombre_usuario,
        email: user.email,
        nivel: user.nivel,
        xp_actual: user.xp_actual,
        oro: user.oro,
      },
    });
  } catch (error) {
    return next(error);
  }
};

// Controlador de inicio de sesión
export const login = async (req, res, next) => {
  try {
    const { email, contraseña } = req.body;

// Validación de credenciales del usuario
    const user = await findUserByEmail(email);
    if (!user || user.contraseña !== contraseña) {
      const err = new Error('Credenciales inválidas');
      err.statusCode = 401;
      return next(err);
    }

    const session = await createSession(user.id_usuario);

    // Respuesta exitosa con los datos de la sesión iniciada y del usuario
    return res.status(200).json({
      ok: true,
      message: 'Sesión iniciada correctamente',
      data: {
        id_sesion: session.id_sesion,
        fecha_inicio: session.fecha_inicio,
        usuario: {
          id_usuario: user.id_usuario,
          nombre_usuario: user.nombre_usuario,
          email: user.email,
          nivel: user.nivel,
          xp_actual: user.xp_actual,
          oro: user.oro,
        },
      },
    });
  } catch (error) {
    return next(error);
  }
};

// Controlador de cierre de sesión
export const logout = async (req, res, next) => {
  try {
    const sessionId = req.header('x-session-id');

    if (!sessionId) {
      const err = new Error('Sesión no proporcionada');
      err.statusCode = 400;
      return next(err);
    }

    // Eliminación de la sesión
    const deleted = await deleteSession(sessionId);
    if (!deleted) {
      const err = new Error('La sesión no existe');
      err.statusCode = 404;
      return next(err);
    }

    return res.status(200).json({
      ok: true,
      message: 'Sesión cerrada correctamente',
    });
  } catch (error) {
    return next(error);
  }
};