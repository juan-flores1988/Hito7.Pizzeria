import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { UserContext } from "../Context/UserContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, increaseCount, decreaseCount, totalAPagar } =
    useContext(CartContext);
  const { token } = useContext(UserContext);
  return (
    <>
      <section className="flex flex-col items-center text-black">
        <div>
          {cart.map((cart) => (
            <div key={cart.id} className="flex justify-between">
              <div className="flex gap-4 text-center mr-6 items-center font-bold">
                <img
                  className="rounded-xl w-24"
                  src={cart.img}
                  alt="imagen pizza"
                />
                <h2 className="sm:text-2xl text-xs">
                  {cart.name.toUpperCase()}
                </h2>
                <h4>${cart.price}</h4>
              </div>
              <div className="flex sm:gap-2">
                <button
                  className="btn my-12 p-2 rounded-xl"
                  onClick={() => decreaseCount(cart.id)}
                >
                  -
                </button>
                <p className="my-12 p-2 rounded-xl">{cart.count}</p>
                <button
                  className="btn my-12 p-2 rounded-xl"
                  onClick={() => increaseCount(cart.id)}
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 font-bold text-center">
          {totalAPagar > 0 ? (
            <>
              <h3>
                Total:
                {new Intl.NumberFormat("es-CL", {
                  style: "currency",
                  currency: "CLP",
                }).format(totalAPagar)}
              </h3>
              {token ? (
                <button className="btn btn-neutral mt-4">Pagar</button>
              ) : (
                <>
                  <div className="flex flex-col">
                    <Link to={"/login"} className="btn btn-neutral mt-4">
                      Iniciar Sesion
                    </Link>
                    <Link to={"/register"} className="btn btn-neutral mt-4">
                      Registrarse
                    </Link>
                  </div>
                </>
              )}
            </>
          ) : (
            <p>El carrito esta Vacio</p>
          )}
        </div>
      </section>
    </>
  );
};

export default Cart;
