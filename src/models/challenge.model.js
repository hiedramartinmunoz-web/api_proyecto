// Array de challenges disponibles
const challenges = [];

// Array de challenges completados por los usuarios
const completados = [];

let nextId = 1;

// Obtener todos los challenges
export const findAllChallenges = async () => {
  return challenges;
};

// Buscar un challenge por su ID
export const findChallengeById = async (id_challenge) => {
  return challenges.find(
    (c) => c.id_challenge === Number(id_challenge)
  ) || null;
};

// Obtener los challenges completados por un usuario
export const findCompletedChallenges = async (id_usuario) => {
  return completados.filter(
    (c) => c.id_usuario === Number(id_usuario)
  );
};

// Comprobar si el usuario ya ha completado un challenge
export const findCompletedChallenge = async (
  id_usuario,
  id_challenge
) => {
  return completados.find(
    (c) =>
      c.id_usuario === Number(id_usuario) &&
      c.id_challenge === Number(id_challenge)
  ) || null;
};

// Guardar un challenge completado
export const createCompletedChallenge = async ({
  id_usuario,
  id_challenge,
  respuesta,
}) => {
  const nuevo = {
    id_completado: nextId++,
    id_usuario,
    id_challenge: Number(id_challenge),
    respuesta,
    fecha_completado: new Date().toISOString(),
  };

  completados.push(nuevo);

  return nuevo;
};