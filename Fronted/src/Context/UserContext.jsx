import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const UserContext = createContext();

const UserContextProvider = ({ children }) => {
  const [token, setToken] = useState(true);

  const navigate = useNavigate();

  const cerrarSesion = () => {
    const confirmar = window.confirm("¿Desea Cerrar Sesion?");
    if (confirmar) {
      setToken(false);
      navigate("/");
    }
  };
  const stateGlobal = { token, cerrarSesion };
  return (
    <UserContext.Provider value={stateGlobal}>{children}</UserContext.Provider>
  );
};

export default UserContextProvider;
