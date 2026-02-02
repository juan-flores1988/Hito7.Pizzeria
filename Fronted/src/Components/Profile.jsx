import { Link } from "react-router-dom";

const Profile = () => {
  return (
    <>
      <div className="text-black flex justify-center m-12 text-center">
        <div>
          <h4>¡Hola! Fulano@correo.cl</h4>
          <Link to="/" className="btn btn-neutral mt-4">
            ir a Inicio
          </Link>
        </div>
      </div>
    </>
  );
};

export default Profile;
