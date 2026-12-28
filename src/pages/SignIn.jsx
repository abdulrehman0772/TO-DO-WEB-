import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { loadTasks } from "../tasks";
import { loadProfile } from "../profile";
import "./SignIn.css";

export default function SignIn() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      await signInWithEmailAndPassword(auth, form.email, form.password);
      await loadProfile();   // <-- new line: loads the saved name, contact and position
      await loadTasks();
      navigate("/");         // use "/dashboard" to open the dashboard after login
    } catch (err) {
      const messages = {
        "auth/invalid-credential": "Wrong email or password.",
        "auth/invalid-email": "Please enter a valid email.",
        "auth/too-many-requests": "Too many attempts. Try again later.",
      };
      setError(messages[err.code] || "Something went wrong. Please try again.");
    }
  };

  return (
    <main className="signin">
      <div className="signin__card">
        <form className="signin__form" onSubmit={handleSubmit}>
          <h1 className="signin__title">Sign In</h1>

          <div className="signin__field">
            <img src="/email-icon.png" alt="" width="28" height="28" />
            <input
              className="signin__input"
              name="email"
              type="email"
              placeholder="Enter Email"
              aria-label="Enter Email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="signin__field">
            <img src="/pass-icon.png" alt="" width="28" height="28" />
            <input
              className="signin__input"
              name="password"
              type="password"
              placeholder="Enter Password"
              aria-label="Enter Password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <p className="signin__switch">
            Don't have an account? <Link to="/signup">Create One</Link>
          </p>

          {error && (
            <p className="signin__error" role="alert">
              {error}
            </p>
          )}

          <button
            className="signin__btn"
            type="submit"
            disabled={!form.email || !form.password}
          >
            Login
          </button>
        </form>

        <div className="signin__art">
          <img src="/hero-signin.png" alt="" />
        </div>
      </div>
    </main>
  );
}