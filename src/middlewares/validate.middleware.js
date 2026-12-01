
// Middleware de validación de datos de entrada
const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true,
    });

    // Si hay errores de validación, se envía una respuesta con los detalles del error
    if (error) {
      return res.status(400).json({
        ok: false,
        message: 'Error de validación en los datos enviados',
        errors: error.details.map((detail) => ({
          field: detail.path.join('.'),
          message: detail.message,
        })),
      });
    }

    // Si la validación es exitosa, se asignan los valores validados a la propiedad correspondiente del request
    req[property] = value;
    return next();
  };
};

export default validate;