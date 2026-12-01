// Middleware de manejo de errores
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  if (statusCode >= 500) {
    console.error('[ERROR]', err);
  }
// Envío de la respuesta de error al cliente
  return res.status(statusCode).json({
    ok: false,
    message: err.message || 'Error interno del servidor',
  });
};

export default errorHandler;