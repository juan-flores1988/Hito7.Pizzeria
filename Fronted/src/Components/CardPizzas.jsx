import { Link } from "react-router-dom";

const CardPizzas = ({ pizza, addToCart }) => {
  const { name, price, ingredients, img, desc, id } = pizza;

  return (
    <>
      <div className="card bg-white w-70 shadow-sm text-black my-6">
        <figure className="px-2 pt-2">
          <img src={img} className="rounded-xl" />
        </figure>
        <div className="card-body ">
          <h2 className="card-title text-xl font-bold">{name.toUpperCase()}</h2>
          <p className="text-pretty h-15 overflow-auto indent-2">{desc}</p>
          <h4 className="font-bold mt-2">🍕Ingredientes:</h4>
          <ul className="text-xs text-center flex flex-wrap gap-1 justify-center">
            {ingredients.map((ingrediente, i) => (
              <li key={i}>{ingrediente}</li>
            ))}
          </ul>
          <p className="text-md text-center">
            Precio: <span className="text-amber-600">$</span>
            {price}
          </p>
          <div className="card-actions flex justify-center">
            <Link to={`infopizza/${id}`} className="btn btn-dash text-xs">
              👀 Ver Mas
            </Link>

            <button
              className="btn btn-dash text-xs"
              onClick={() => addToCart(pizza)}
            >
              🛒 Añadir
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardPizzas;
