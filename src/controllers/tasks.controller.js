import {
  findTasksByUser,
  createTask,
  updateTask,
  deleteTask,
} from '../models/task.model.js';

export const getAll = async (req, res, next) => {
  try {
    const userId = Number(req.query.id_usuario);

    if (!Number.isInteger(userId) || userId < 1) {
      const error = new Error('El id_usuario es obligatorio y debe ser válido');
      error.statusCode = 400;
      return next(error);
    }

    const tasks = await findTasksByUser(userId);
    return res.status(200).json({ ok: true, data: tasks });
  } catch (error) {
    return next(error);
  }
};

export const create = async (req, res, next) => {
  try {
    const task = await createTask(req.body);
    return res.status(201).json({ ok: true, data: task });
  } catch (error) {
    return next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const task = await updateTask(req.params.id, req.body);

    if (!task) {
      const error = new Error('Tarea no encontrada');
      error.statusCode = 404;
      return next(error);
    }

    return res.status(200).json({ ok: true, data: task });
  } catch (error) {
    return next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    const deleted = await deleteTask(req.params.id);

    if (!deleted) {
      const error = new Error('Tarea no encontrada');
      error.statusCode = 404;
      return next(error);
    }

    return res.status(200).json({ ok: true, message: 'Tarea eliminada correctamente' });
  } catch (error) {
    return next(error);
  }
};

export const getTasks = getAll;
