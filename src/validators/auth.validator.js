import Joi from 'joi'; // Importación de la biblioteca Joi para la validación de datos

// Esquemas de validación para los datos de registro y login
export const registerSchema = Joi.object({
  nombre_usuario: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().max(100).required(),
  contraseña: Joi.string().min(6).max(100).required(),
});

// Esquema de validación para los datos de inicio de sesión
export const loginSchema = Joi.object({
  email: Joi.string().email().max(100).required(),
  contraseña: Joi.string().min(1).required(),
});