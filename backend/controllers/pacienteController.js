import Paciente from "../models/Paciente.js"; // Importamos el modelo paciente

const agregarPaciente = async (req, res) => {
    const paciente = new Paciente(req.body);
    // delete req.body.id;
    // Le asigno el id del veterinario autenticado al campo paciente.veterinario
    paciente.veterinario = req.veterinario.id;
    try {
        const pacienteAlmacenado = await paciente.save();
        res.json(pacienteAlmacenado);
    } catch (error) {
        console.log(error);
    }
}

const obtenerPacientes = async (req, res) => {
    // Filtramos por el campo veterinario que sea igual a la variable req.veterinario
    const pacientes = await Paciente.find().where('veterinario').equals(req.veterinario);
    res.json(pacientes);
}

const obtenerPaciente = async (req, res) => {
    const { id } = req.params // Extraemos el id que trae por la URL
    const paciente = await Paciente.findById(id); // Filtramos los pacientes por el id

    if (!paciente) {
        return res.status(400).json({ msg: 'No encontrado' })
    }

    // Validamos si el id del veterinario del paciente es diferente al id del veterinario que está logueado
    if (paciente.veterinario._id.toString() !== req.veterinario._id.toString()) {
        // Retorna una respuesta
        return res.json({ msg: 'Accion no válida' });
    }

    // Muestra el paciente
    res.json(paciente);
}

const actualizarPaciente = async (req, res) => {
    const { id } = req.params // Extraemos el id que trae por la URL
    const paciente = await Paciente.findById(id); // Filtramos los pacientes por el id

    if (!paciente) {
        return res.status(400).json({ msg: 'No encontrado' })
    }

    // Validamos si el id del veterinario del paciente es diferente al id del veterinario que está logueado
    if (paciente.veterinario._id.toString() !== req.veterinario._id.toString()) {
        // Retorna una respuesta
        return res.json({ msg: 'Accion no válida' });
    }

    // Actualizar paciente
    paciente.nombre = req.body.nombre || paciente.nombre;
    paciente.propietario = req.body.propietario || paciente.propietario;
    paciente.email = req.body.email || paciente.email;
    paciente.fecha = req.body.fecha || paciente.fecha;
    paciente.sintomas = req.body.sintomas || paciente.sintomas;

    try {
        const pacienteActualizado = await paciente.save();
        res.json(pacienteActualizado);
    } catch (error) {
        console.log(error);
    }
}

const eliminarPaciente = async (req, res) => {
    const { id } = req.params // Extraemos el id que trae por la URL
    const paciente = await Paciente.findById(id); // Filtramos los pacientes por el id

    // Validamos si no hay un paciente
    if (!paciente) {
        // Retorna un mensaje
        return res.status(400).json({ msg: 'No encontrado' })
    }

    // Validamos si el id del veterinario del paciente es diferente al id del veterinario que está logueado
    if (paciente.veterinario._id.toString() !== req.veterinario._id.toString()) {
        // Retorna una respuesta
        return res.json({ msg: 'Accion no válida' });
    }

    try {
        await paciente.deleteOne();
        res.json({msg: 'Paciente eliminado'})
    } catch (error) {
        console.log(error);
    }
}

export {
    agregarPaciente,
    obtenerPacientes,
    obtenerPaciente,
    actualizarPaciente,
    eliminarPaciente
}