import Joi from 'joi';

// Validación para completar un challenge
export const completeChallengeSchema = Joi.object({
  respuesta: Joi.string().trim().min(1).max(500).required().messages({
      'string.empty': 'La respuesta no puede estar vacía',
      'any.required': 'La respuesta es obligatoria',
    }),
});