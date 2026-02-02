import { Link } from "react-router-dom";

const NoFound = () => {
  return (
    <>
      <div className="text-black flex justify-center items-center text-center mt-24">
        <img
          className="mix-blend-multiply w-68 h-78"
          src="./caricatura404.jpg"
          alt="Caricatura"
        />
        <div>
          <p className="text-5xl font-bold animate-bounce">
            Oops! Esta ruta no existe.
          </p>
          <Link to="/">
            <button className="btn btn-neutral mt-4">Volver al inicio</button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default NoFound;
