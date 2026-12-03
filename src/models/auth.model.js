// Modelo de autenticación en memoria
const users = [];
const sessions = [];

let nextUserId = 1;
let nextSessionId = 1;

// Funciones para manejar usuarios y sesiones
export const findUserByEmail = async (email) => {
  return users.find((u) => u.email === email) || null;
};

export const findUserById = async (id_usuario) => {
  return users.find((u) => u.id_usuario === Number(id_usuario)) || null;
};

// Función para encontrar un usuario por nombre de usuario
export const findUserByUsername = async (nombre_usuario) => {
  return users.find((u) => u.nombre_usuario === nombre_usuario) || null;
};

export const updateUser = async (id_usuario, datos) => {
  const user = await findUserById(id_usuario);
  if (!user) return null;

  Object.assign(user, datos);
  return user;
};

// Función para crear un nuevo usuario
export const createUser = async ({ nombre_usuario, email, contraseña }) => {
  const newUser = {
    id_usuario: nextUserId++,
    nombre_usuario,
    email,
    contraseña,
    nivel: 1,
    xp_actual: 0,
    oro: 0,
  };
  users.push(newUser);
  return newUser;
};

// Función para crear una nueva sesión
export const createSession = async (id_usuario) => {
  const newSession = {
    id_sesion: nextSessionId++,
    id_usuario,
    fecha_inicio: new Date().toISOString(),
  };
  sessions.push(newSession);
  return newSession;
};

export const findSessionById = async (id_sesion) => {
  return sessions.find((s) => s.id_sesion === Number(id_sesion)) || null;
};

// Función para eliminar una sesión por su ID
export const deleteSession = async (id_sesion) => {
  const index = sessions.findIndex((s) => s.id_sesion === Number(id_sesion));
  if (index === -1) return false;
  sessions.splice(index, 1);
  return true;
};