import mongoose from 'mongoose'; // Importamos mongoose
import bcrypt from 'bcrypt'; // Importamos bcrypt
import generarId from '../helpers/generarId.js'

// Definimos el schema
const veterinarioSchema = mongoose.Schema({
    nombre: {
        type: String,
        required: true, // Para que sea requerido
        trim: true // Para eliminar espacios en blanco (inicio y final)
    },

    password: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true, // Para que sea unico email
        trim: true
    },

    telefono: {
        type: String,
        default: null, // No será obligatorio el telefono, asi que puede ser null
        trim: true
    },

    web: {
        type: String,
        default: null
    },

    token: {
        type: String,
        default: generarId
    },

    confirmado: {
        type: Boolean,
        default: false
    }

});

// Generamos un middleware que se ejecuta antes de guardar
veterinarioSchema.pre('save', async function(next) {

    // Si esta hasheado, va a ignorar
    if (!this.isModified('password')) {
        next();
    }

    // Generamos un salt
    const salt = await bcrypt.genSalt(10);
    // Hasheamos el password
    this.password = await bcrypt.hash(this.password, salt);
})

// Le asignamos un metodo al schema
veterinarioSchema.methods.comprobarPassword = async function(passwordFormulario) {
    return await bcrypt.compare(passwordFormulario, this.password) // Retorna true o false
}

// Registrar schema en mongoose
const Veterinario  = mongoose.model("Veterinario", veterinarioSchema);

export default Veterinario;