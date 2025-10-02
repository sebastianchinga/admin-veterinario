import { useContext } from "react";
import AuthContext from "../context/AuthProvider";

const useAuth = () => {
    // Usamos el context AuthContext
    return useContext(AuthContext);
}

export default useAuth;