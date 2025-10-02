import { useEffect, useState } from "react";
import AdminNav from "../components/AdminNav"
import useAuth from '../hooks/useAuth'
import Alerta from "../components/Alerta";

const EditarPerfil = () => {

    // Datos del usuario logueado
    const { auth, actualizarPerfil } = useAuth();
    // State para setear el perfil con los datos del usuario logueado
    const [perfil, setPerfil] = useState({});
    const [alerta, setAlerta] = useState({});

    useEffect(() => {
        // Lo usaremos para mostrar info a los inputs
        setPerfil(auth)
    }, [auth])

    const handleSubmit = async (e) => {
        e.preventDefault();

        const {nombre, email} = perfil;

        if ([nombre, email].includes("")) {
            setAlerta({
                msg: 'Nombre y Email son obligatorios',
                error: true
            })
            return;
        }

        const resultado = await actualizarPerfil(perfil)
        setAlerta(resultado);
    }

    const {msg} = alerta

    return (

        <>
            <AdminNav />

            <h2 className="font-black text-3xl text-center mt-10">Editar Perfil</h2>
            <p className="text-xl  mt-5 mb-10 text-center">Modifica tu {''} <span className="text-indigo-600 font-bold">Información aquí</span></p>

            <div className="flex justify-center">
                <div className="w-full md:w-1/2 bg-white shadow rounded-lg p-5">
                    {msg && <Alerta alerta={alerta}/>}
                    <form onSubmit={handleSubmit}>
                        <div className="my-3">
                            <label className="uppercase font-bold text-gray-600">Nombre</label>
                            <input type="text"
                                name="nombre" className="border bg-gray-50 w-full p-2 mt-5 rounded-lg"
                                value={perfil.nombre || ''}
                                onChange={e => setPerfil({
                                    ...perfil,
                                    [e.target.name]: e.target.value
                                })} />
                        </div>

                        <div className="my-3">
                            <label className="uppercase font-bold text-gray-600">Sitio web</label>
                            <input
                                type="text"
                                name="web"
                                className="border bg-gray-50 w-full p-2 mt-5 rounded-lg"
                                value={perfil.web || ''}
                                onChange={e => setPerfil({
                                    ...perfil,
                                    [e.target.name]: e.target.value
                                })} />
                        </div>

                        <div className="my-3">
                            <label className="uppercase font-bold text-gray-600">Teléfono</label>
                            <input
                                type="tel"
                                name="telefono"
                                className="border bg-gray-50 w-full p-2 mt-5 rounded-lg"
                                value={perfil.telefono || ''}
                                onChange={e => setPerfil({
                                    ...perfil,
                                    [e.target.name]: e.target.value
                                })} />
                        </div>

                        <div className="my-3">
                            <label className="uppercase font-bold text-gray-600">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="border bg-gray-50 w-full p-2 mt-5 rounded-lg"
                                value={perfil.email || ''}
                                onChange={e => setPerfil({
                                    ...perfil,
                                    [e.target.name]: e.target.value
                                })} />
                        </div>

                        <input type="submit" value="Guardar cambiar" className="bg-indigo-700 px-10 py-3 font-bold text-white rounded-lg uppercase w-full mt-5" />
                    </form>
                </div>
            </div>
        </>
    )
}

export default EditarPerfil