import NavBar from "./Components/NavBar";
import Home from "./Pages/Home";
import Footer from "./Components/Footer";
import RegisterPage from "./Pages/RegisterPage";
import LoginPage from "./Pages/LoginPage";
import Cart from "./Pages/Cart";
import Pizza from "./Pages/Pizza";
import Profile from "./Components/Profile";
import NoFound from "./Components/NoFound";
import { Routes, Route } from "react-router-dom";
import InfoPizza from "./Components/InfoPizza";
import { UserContext } from "./Context/UserContext";
import { useContext } from "react";

function App() {
  const { token } = useContext(UserContext);
  return (
    <>
      <div className="flex flex-col min-h-screen bg-gray-100 ">
        <NavBar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/infopizza/:id" element={<InfoPizza />} />
            <Route
              path="/register"
              element={!token ? <RegisterPage /> : <Home />}
            />
            <Route path="/login" element={!token ? <LoginPage /> : <Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/pizza/p001" element={<Pizza />} />
            <Route
              path="/profile"
              element={token ? <Profile /> : <LoginPage />}
            />

            <Route path="*" element={<NoFound />} />
          </Routes>
        </main>
        <footer>
          <Footer />
        </footer>
      </div>
    </>
  );
}

export default App;
