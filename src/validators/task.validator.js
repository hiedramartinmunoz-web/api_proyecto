import Joi from 'joi';

export const createTaskSchema = Joi.object({
  id_usuario: Joi.number().integer().positive().required(),
  titulo: Joi.string().trim().min(1).max(200).required(),
  descripcion: Joi.string().allow('').max(2000),
  fecha_limite: Joi.string().isoDate().allow(null),
});

export const updateTaskSchema = Joi.object({
  titulo: Joi.string().trim().min(1).max(200),
  descripcion: Joi.string().allow('').max(2000),
  fecha_limite: Joi.string().isoDate().allow(null),
  completada: Joi.boolean(),
})
  .min(1)
  .messages({
    'object.min': 'Debe enviar al menos un campo para actualizar',
  });