import mongoose from "mongoose"; // Importamos mongoose

const conectarDB = async () => {
    try {
        // Usamos connect para conectarnos con mongoose y almacenamos el resultado en una variable
        // Primer argumento: String de conexion || Segundo argumento: Objeto de configuracion
        const db = await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        // Creamos una URL con el host y el puerto
        const url = `${db.connection.host}: ${db.connection.port}`
        // Imprimimos un mensaje
        console.log(`MongoDB conectado en: ${url}`);
    } catch (error) {
        console.log(`error: ${error.message}`);
        process.exit(1)
    }
}

export default conectarDB;