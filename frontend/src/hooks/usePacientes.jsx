import { useContext } from "react";
import PacientesContext from "../context/PacientesProvider";

const usePacientes = () => {
    // Usamos el context PacientesContext
    return useContext(PacientesContext);
}

export default usePacientes;