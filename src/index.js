import express from 'express'; //Importación de express para crear el servidor
import authRoutes from './routes/auth.routes.js'; //Importación de las rutas de autenticación
import errorHandler from './middlewares/error.middleware.js'; //Importación del middleware global de manejo de errores
import challengeRoutes from './routes/challenges.routes.js';
import taskRoutes from './routes/tasks.routes.js';


const app = express(); //Creación de la aplicación express
const PORT = process.env.PORT || 3000; //Definición del puerto en el que correrá el servidor, por defecto 3000

app.use(express.json()); //Middleware para parsear el cuerpo de las solicitudes como JSON

//Rutas de autenticación (/api/auth/register, /api/auth/login, /api/auth/logout)
app.use('/api/auth', authRoutes);
app.use('/api/challenges', challengeRoutes);
app.use('/api/tasks', taskRoutes);

app.use(errorHandler);



app.listen(PORT, () => { //Inicio del servidor y escucha en el puerto definido
  console.log(`Servidor corriendo en puerto ${PORT}`); //
});


export default app; //Exportación de la aplicación 