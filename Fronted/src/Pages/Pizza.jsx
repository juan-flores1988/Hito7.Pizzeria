import { useEffect, useState } from "react";
import CardPizzas from "../Components/CardPizzas";

const Pizza = () => {
  const [pizzas, setPizzas] = useState([]);

  const urlPizza = "http://localhost:5000/api/pizzas/p001";

  const getPizza = async () => {
    const resp = await fetch(urlPizza);
    const data = await resp.json();
    setPizzas([data]);
  };

  useEffect(() => {
    getPizza();
  }, []);

  return (
    <>
      <div className="flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8 mt-12 px-6">
          {pizzas.map((pizza) => (
            <CardPizzas
              key={pizza.id}
              name={pizza.name}
              desc={pizza.desc}
              price={pizza.price}
              ingredients={pizza.ingredients}
              img={pizza.img}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Pizza;
