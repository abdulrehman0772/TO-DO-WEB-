import { useState } from "react";
import { Link } from "react-router-dom";
import "./SignIn.css";

export default function SignIn() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    // TODO: connect Firebase here, e.g.
    // signInWithEmailAndPassword(auth, email, form.password)
    console.log("Ready to log in:", form.username);
  };

  return (
    <main className="signin">
      <div className="signin__card">
        <form className="signin__form" onSubmit={handleSubmit}>
          <h1 className="signin__title">Sign In</h1>

          <div className="signin__field">
            <img src="/icons/user.svg" alt="" width="28" height="28" />
            <input
              className="signin__input"
              name="username"
              type="text"
              placeholder="Enter Username"
              aria-label="Enter Username"
              autoComplete="username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="signin__field">
            <img src="/icons/lock.svg" alt="" width="28" height="28" />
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
            disabled={!form.username || !form.password}
          >
            Login
          </button>
        </form>

        <div className="signin__art">
          <img src="/images/signin-illustration.png" alt="" />
        </div>
      </div>
    </main>
  );
}