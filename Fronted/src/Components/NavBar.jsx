import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { UserContext } from "../Context/UserContext";
const NavBar = () => {
  const { totalAPagar } = useContext(CartContext);
  const { token, cerrarSesion } = useContext(UserContext);

  const total = totalAPagar;

  return (
    <>
      <div className="navbar bg-base-300 shadow-sm py-0">
        <div className="flex-1">
          <h2 className="sm:text-xl text-xs">
            <Link to="/">
              <button className="cursor-pointer">¡Pizzeria Mamma Mia!</button>
            </Link>
          </h2>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal text-xs sm:text-lg mt-2">
            <li>
              <Link to="/">🍕Home</Link>
            </li>
            {token ? (
              <>
                <li>
                  <Link to="profile">🔓Profile</Link>
                </li>
                <li>
                  <button onClick={cerrarSesion}>🔒Logout</button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="register">🔐Register</Link>
                </li>
                <li>
                  <Link to="login">🔐Login</Link>
                </li>
              </>
            )}

            <li>
              <Link to="cart">
                <button className="btn btn-dash ml-1 text-xs p-2 ">
                  {new Intl.NumberFormat("es-CL", {
                    style: "currency",
                    currency: "CLP",
                  }).format(total)}
                </button>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default NavBar;
