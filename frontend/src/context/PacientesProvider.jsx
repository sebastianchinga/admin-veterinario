import { createContext, useState, useEffect } from "react";
import clienteAxios from '../config/axios'
import useAuth from "../hooks/useAuth";

const PacientesContext = createContext();

export const PacientesProvider = ({ children }) => {

    // Lista de pacientes
    const [pacientes, setPacientes] = useState([]);
    // Almacenar paciente a guardar o editar
    const [paciente, setPaciente] = useState({});
    const { auth } = useAuth();

    // Obtener los pacientes
    useEffect(() => {
        const obtenerPacientes = async () => {
            try {
                // Obtener token
                const token = localStorage.getItem('token');
                if (!token) return
                // Creamos un objeto de configuracion para enviar una autorizacion
                const config = {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                }
                // Consultar API
                const { data } = await clienteAxios('/pacientes', config);
                setPacientes(data);
            } catch (error) {
                console.log(error);
            }
        }

        obtenerPacientes()
    }, [auth])

    // Guardar paciente
    const guardarPaciente = async (paciente) => {

        // Obtenemos el token
        const token = localStorage.getItem('token')
        // Creamos un objeto de configuracion para enviar una autorizacion
        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        }

        if (paciente.id) {
            // Editamos
            try {
                // Hacemos la peticion
                const { data } = await clienteAxios.put(`/pacientes/${paciente.id}`, paciente, config)

                // Iteramos pacientes y si id del paciente iterado es igual al id del registro data retorna data, sino retona el paciente iterado
                const pacientesActualizado = pacientes.map(pacienteState => pacienteState._id === data._id ? data : pacienteState);

                // Seteammos los pacientes con el array pacientesActualizado
                setPacientes(pacientesActualizado)
            } catch (error) {
                console.log(error.response.data.msg);
            }

        } else {
            // Creamos nuevo registro
            try {
                // Hacemos la petición
                const { data } = await clienteAxios.post('/pacientes', paciente, config)
                // Hacemos una copia pero sin los tres campos (createdAt, updatedAt y __v)
                const { createdAt, updatedAt, __v, ...pacienteAlmacenado } = data
                // Agregamos al state
                setPacientes([pacienteAlmacenado, ...pacientes])
            } catch (error) {
                console.log(error.response.data.msg);

            }
        }



    }

    // Funcion que recibe un objeto paciente
    const setEdicion = (paciente) => {
        setPaciente(paciente)
    }

    // Elimina paciente
    const eliminarPaciente = async id => {
        const confirmar = confirm('¿Confirmas que deseas eliminar?');
        if (confirmar) {
            try {
                // Obtenemos el token
                const token = localStorage.getItem('token')
                // Creamos un objeto de configuracion para enviar una autorizacion
                const config = {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                }

                const { data } = await clienteAxios.delete(`/pacientes/${id}`, config);
                const pacientesActualizado = pacientes.filter(pacienteState => pacienteState._id !== id);
                setPacientes(pacientesActualizado)
            } catch (error) {
                console.log(error);
            }
        }
    }

    return (
        <PacientesContext.Provider
            value={{
                pacientes,
                guardarPaciente,
                setEdicion,
                paciente,
                eliminarPaciente
            }}
        >
            {children}
        </PacientesContext.Provider>
    )
}

export default PacientesContext;