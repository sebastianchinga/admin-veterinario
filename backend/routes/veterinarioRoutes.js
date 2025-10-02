import express from 'express' // Importamos express
import { autenticar, comprobarToken, confirmar, nuevoPassword, olvidePassword, perfil, registrar, actualizarPerfil, actualizarPassword } from '../controllers/veterinarioController.js'; // Importamos el controlador
import checkAuth from '../middleware/authMiddleware.js';

// Usamos el router de express
const router = express.Router();

// Registramos rutas
router.post('/', registrar)
router.get('/confirmar/:token', confirmar)
router.post('/login', autenticar);
router.post('/olvide-password', olvidePassword) // Pagina para colocar email

// router.get('/olvide-password/:token', comprobarToken); // Para validar el token
// router.post('/olvide-password/:token', nuevoPassword); // Para que el usuario defina su password nuevo

router.route('/olvide-password/:token').get(comprobarToken).post(nuevoPassword)

// Area privada
router.get('/perfil', checkAuth, perfil)
router.put('/perfil/:id', checkAuth, actualizarPerfil)
router.put('/actualizar-password', checkAuth, actualizarPassword)

export default router;