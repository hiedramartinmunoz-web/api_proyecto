import { Router } from 'express'; //Importación del Router de express para definir rutas
import validate from '../middlewares/validate.middleware.js'; //Importación del middleware de validación de datos
import { registerSchema, loginSchema } from '../validators/auth.validator.js'; //Importación de los esquemas de validación para registro y login
import { register, login, logout } from '../controllers/auth.controller.js'; //Importación de los controladores de autenticación

const router = Router();

router.post('/register', validate(registerSchema), register); //Ruta para registrar un nuevo usuario, con validación de datos
router.post('/login', validate(loginSchema), login); //Ruta para iniciar sesión, con validación de datos
router.post('/logout', logout); //Ruta para cerrar sesión, sin validación de datos
 
export default router;