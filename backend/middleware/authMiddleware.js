import jwt from 'jsonwebtoken'; // Importamos jwt
import Veterinario from '../models/Veterinario.js';

const checkAuth = async (req, res, next) => {
    let token;
    // console.log(req.headers.authorization); // Accediendo al token
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        // Comprobar el JWT
        try {
            // Cortamos y traemos la parte del token nomas
            token = req.headers.authorization.split(" ")[1];
            // Comprobamos el jwt y trae la info que le pasamos
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Buscamos el usuario por el id y almacenamos a una variable de express para crear una session
            req.veterinario = await Veterinario.findById(decoded.id).select("-password -token -confirmado");

            return next();            
            
        } catch (e) {
            const error = new Error('Token no válido');
            return res.status(403).json({msg: error.message})   
        }
    }

    // Si no hay un token en la variable
    if (!token) {
        // Retornamos una respuesta de error
        const error = new Error('Token no válido o inexistente');
        res.status(403).json({msg: error.message})
    }


    
    next(); // Para que pase al siguiente middleware
}
export default checkAuth;