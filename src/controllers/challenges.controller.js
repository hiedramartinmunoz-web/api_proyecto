import {
  findAllChallenges,
  findChallengeById,
  findCompletedChallenges,
  findCompletedChallenge,
  createCompletedChallenge,
} from '../models/challenge.model.js';
import {
  findSessionById,
  findUserById,
  updateUser,
} from '../models/auth.model.js';

// Obtener todos los desafíos
export const getAllChallenges = async (req, res, next) => {
  try {
    const challenges = await findAllChallenges();
    return res.status(200).json(challenges);
  } catch (error) {
    return next(error);
  }
};

// Obtener un desafío por su ID
export const getChallengeById = async (req, res, next) => {
  try {
    const challenge = await findChallengeById(req.params.id);

    if (!challenge) {
      return res.status(404).json({ message: 'Desafío no encontrado' });
    }

    return res.status(200).json(challenge);
  } catch (error) {
    return next(error);
  }
};

// Obtener los desafíos completados por el usuario
export const getMyChallenges = async (req, res, next) => {
  try {
    const sessionId = req.headers['x-session-id'];
    const session = await findSessionById(sessionId);

    if (!session) {
      return res.status(401).json({ message: 'Sesión no válida' });
    }

    const completedChallenges = await findCompletedChallenges(session.id_usuario);
    return res.status(200).json(completedChallenges);
  } catch (error) {
    return next(error);
  }
};

// Completar un desafío
export const completeChallenge = async (req, res, next) => {
  try {
    const sessionId = req.headers['x-session-id'];
    const session = await findSessionById(sessionId);

    if (!session) {
      return res.status(401).json({ message: 'Sesión no válida' });
    }

    const challenge = await findChallengeById(req.params.id);

    if (!challenge) {
      return res.status(404).json({ message: 'Desafío no encontrado' });
    }

    const alreadyCompleted = await findCompletedChallenge(
      session.id_usuario,
      challenge.id_challenge
    );

    if (alreadyCompleted) {
      return res.status(409).json({
        message: 'Ya has completado este desafío'
      });
    }

    const user = await findUserById(session.id_usuario);

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    const completedChallenge = await createCompletedChallenge({
      id_usuario: user.id_usuario,
      id_challenge: challenge.id_challenge,
      respuesta: req.body.respuesta,
    });

    await updateUser(user.id_usuario, {
      xp_actual: user.xp_actual + (challenge.xp || 0),
      oro: user.oro + (challenge.oro || 0),
    });

    return res.status(201).json({
      message: 'Desafío completado',
      completedChallenge,
    });
  } catch (error) {
    return next(error);
  }
};