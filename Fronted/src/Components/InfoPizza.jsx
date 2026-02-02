import { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../Context/CartContext";
const InfoPizza = () => {
  const [infoPizza, setInfoPizza] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);

  const { id } = useParams();

  console.log(addToCart);
  const urlPizza = `http://localhost:5000/api/pizzas/${id}`;

  useEffect(() => {
    const getPizza = async () => {
      try {
        setLoading(true);
        setError(null);
        const resp = await fetch(urlPizza);

        if (!resp.ok) throw new Error("no se pudo obtener la pizza");

        const data = await resp.json();
        setInfoPizza(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    getPizza();
  }, [id]);

  if (loading)
    return (
      <div className="flex flex-col items-center mt-12">
        <div className="w-10 h-10 border-4 border-dashed rounded-full animate-spin border-amber-600"></div>
        <p className="text-black mt-2">Cargando pizza...</p>
      </div>
    );

  if (error)
    return <p className="text-center text-red-500 mt-8">❌ Error: {error}</p>;

  if (!infoPizza)
    return (
      <p className="text-center text-gray-500 mt-8">
        No se encontró la pizza 🍕
      </p>
    );

  return (
    <>
      <div className="flex justify-center mx-6 ">
        <div className="bg-white shadow-sm text-black my-12 lg:flex rounded-lg w-[90%]">
          <figure className="p-2 w-full">
            <img src={infoPizza?.img} className="rounded-xl w-full" />
          </figure>
          <div className="p-4">
            <h2 className=" text-xl font-bold ">
              {infoPizza?.name.toUpperCase()}
            </h2>
            <p className="text-pretty text-xs lg:text-xl p-4 indent-4">
              {infoPizza?.desc}
            </p>
            <h4 className="font-bold mt-2">🍕Ingredientes:</h4>
            <ul className="text-xs lg:text-lg flex text-pretty gap-1 mt-2 flex-wrap ml-6">
              {infoPizza.ingredients?.map((ingrediente, i) => (
                <li key={i}>{ingrediente.toUpperCase()},</li>
              ))}
            </ul>
            <p className="text-md text-center mt-12">
              Precio: <span className="text-amber-600">$</span>
              {infoPizza?.price}
            </p>
            <div className="flex justify-center gap-4 mt-12">
              <button
                className="btn btn-dash text-xs"
                onClick={() => addToCart(infoPizza)}
              >
                🛒 Añadir
              </button>
            </div>
          </div>
        </div>
      </div>
      <Link
        to="/"
        className="flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold m-2"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Volver
      </Link>
    </>
  );
};

export default InfoPizza;
