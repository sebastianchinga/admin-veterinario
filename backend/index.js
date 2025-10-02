import express from 'express' // Importamos express
import dotenv from 'dotenv' // Importamos dotenv
import cors from 'cors';
import conectarDB from './config/db.js'; // Importamos la conexion a la base de datos
import veterinarioRoutes from './routes/veterinarioRoutes.js'; // Importamos el router de veterinarios
import pacienteRoutes from './routes/pacienteRoutes.js'; // Importamos el router de pacientes

const app = express(); // Mandamos a llamar express

// Llamamos una funcion de dotenv
dotenv.config();

const dominiosPermitidos = [process.env.FRONTEND_URL];
const corsOptions = {
    origin: function(origin, callback) {
        if (dominiosPermitidos.indexOf(origin) !== -1) {
            // El origen del request esta permitido
            callback(null, true);
        } else {
            callback(new Error('No permitido por CORS'))
        }
    }
}

// Hacemos uso de cors
app.use(cors(corsOptions))

// Para recibir y mandar info con json
app.use(express.json());

conectarDB() // Llamamos esa funcion

// Cuando visitemos esta url llamará el router que hay en veterinarioRoutes
app.use('/api/veterinarios', veterinarioRoutes)

// Cuando visitemos esta url llamará el router que hay en pacienteRoutes
app.use('/api/pacientes', pacienteRoutes)

const PORT = process.env.PORT || 4000

// Inicia un servidor
app.listen(PORT, () => {
    console.log(`Servidor funcionando en ${PORT}`);
})