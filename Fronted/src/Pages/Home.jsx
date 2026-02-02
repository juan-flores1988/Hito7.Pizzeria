import { useContext } from "react";
import CardPizzas from "../Components/CardPizzas";
import Header from "../Components/Header";
import { CartContext } from "../Context/CartContext";

const Home = () => {
  const { pizzas, addToCart } = useContext(CartContext);

  return (
    <>
      <Header />
      <div className="flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8 mt-12 px-6">
          {pizzas.map((pizza) => (
            <CardPizzas key={pizza.id} pizza={pizza} addToCart={addToCart} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
