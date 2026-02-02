import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

const CartContextProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [pizzas, setPizzas] = useState([]);

  // llamando al backend
  const urlPizzas = "http://localhost:5000/api/pizzas";
  const getPizzas = async () => {
    const resp = await fetch(urlPizzas);
    const data = await resp.json();
    setPizzas(data);
  };

  useEffect(() => {
    getPizzas();
  }, []);

  const addToCart = (item) => {
    const itemsExist = cart.findIndex((pizzas) => pizzas.id === item.id);

    if (itemsExist === -1) {
      item.count = 1;
      setCart([...cart, item]);
    } else {
      const updateCount = [...cart];
      updateCount[itemsExist].count++;
      setCart(updateCount);
    }
  };

  const increaseCount = (id) => {
    setCart((prevCart) => {
      return prevCart.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      );
    });
  };

  const decreaseCount = (id) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        )
        .filter((item) => item.count > 0);
    });
  };

  const totalAPagar = cart.reduce(
    (acc, item) => acc + item.price * item.count,
    0
  );

  const stateGlobal = {
    cart,
    pizzas,
    increaseCount,
    decreaseCount,
    totalAPagar,
    addToCart,
  };
  return (
    <CartContext.Provider value={stateGlobal}>{children}</CartContext.Provider>
  );
};

export default CartContextProvider;
