import { createContext, useState, useEffect } from "react";
import clienteAxios from "../config/axios";

// Definimos un context
const AuthContext = createContext();

const AuthProvider = ({ children }) => {

    const [cargando, setCargando] = useState(true);
    const [auth, setAuth] = useState({})

    // Cuando cargue el app revise si el usuario está autenticado
    useEffect(() => {
        const autenticarUsuario = async () => {
            // Obtenemos el token
            const token = localStorage.getItem('token');
            // Si no hay token detenemos la ejecucion y deja de cargar
            if (!token) {
                setCargando(false);
                return
            };
            // Enviar un bearer token
            const config = {
                // Enviamos antes de toda la petición
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            }

            // Hacemos la peticion a la url perfil
            try {
                const { data } = await clienteAxios('/veterinarios/perfil', config);
                // Llenamos ese auth con la info de data
                setAuth(data);
            } catch (error) {
                console.log(error.response.data.msg);
                setAuth({})
            }
            // Deja de cargar
            setCargando(false)
        }
        autenticarUsuario();
    }, [])

    const cerrarSesion = () => {
        localStorage.removeItem('token');
        setAuth({});
    }

    const actualizarPerfil = async (datos) => {
        // Obtenemos el token
        const token = localStorage.getItem('token');
        // Si no hay token detenemos la ejecucion y deja de cargar
        if (!token) {
            setCargando(false);
            return
        };
        // Enviar un bearer token
        const config = {
            // Enviamos antes de toda la petición
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        }

        try {
            const url = `/veterinarios/perfil/${datos._id}`;
            const { data } = await clienteAxios.put(url, datos, config);

            // Retorna un objeto
            return {
                msg: 'Almacenado correctamente'
            }
        } catch (error) {
            // Retorna un objeto
            return {
                msg: error.response.data.msg,
                error: true
            }

        }
    }

    const guardarPassword = async (datos) => {
        // Obtenemos el token
        const token = localStorage.getItem('token');
        // Si no hay token detenemos la ejecucion y deja de cargar
        if (!token) {
            setCargando(false);
            return
        };
        // Enviar un bearer token
        const config = {
            // Enviamos antes de toda la petición
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        }

        try {
            const url = `/veterinarios/actualizar-password`;
            const { data } = await clienteAxios.put(url, datos, config);
            // Retornamos un objeto con la respuesta que me da el endpoint
            return {
                msg: data.msg
            }
        } catch (error) {
            // Retornamos un objeto con la respuesta que me da el endpoint
            return {
                msg: error.response.data.msg,
                error: true
            }
        }
    }

    return (
        <AuthContext.Provider
            // Ponemos a disposición el state
            value={{
                auth,
                setAuth,
                cargando,
                cerrarSesion,
                actualizarPerfil,
                guardarPassword
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

// El provider
export {
    AuthProvider
}

// El context
export default AuthContext