import { useNavigate } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="notfound">
      <h1 className="notfound__code">404</h1>
      <h2 className="notfound__title">Page not found</h2>
      <p className="notfound__text">
        The page you are looking for does not exist or the address was typed wrong.
      </p>
      <button
        className="notfound__btn"
        type="button"
        onClick={() => navigate("/signin")}
      >
        Go to Sign In
      </button>
    </main>
  );
}