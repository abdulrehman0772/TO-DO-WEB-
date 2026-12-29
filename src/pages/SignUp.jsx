import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";
import { loadProfile } from "../profile";
import "./SignUp.css";

const fields = [
  { name: "firstName", type: "text", placeholder: "Enter First Name", icon: "/first-name-icon.png", autoComplete: "given-name" },
  { name: "lastName", type: "text", placeholder: "Enter Last Name", icon: "/last-name-icon.png", autoComplete: "family-name" },
  { name: "username", type: "text", placeholder: "Enter Username", icon: "/username-icon.png", autoComplete: "username" },
  { name: "email", type: "email", placeholder: "Enter Email", icon: "/email-icon.png", autoComplete: "email" },
  { name: "password", type: "password", placeholder: "Enter Password", icon: "/pass-icon.png", autoComplete: "new-password" },
  { name: "confirmPassword", type: "password", placeholder: "Confirm Password", icon: "/confirm-pass-icon.png", autoComplete: "new-password" },
];

const initialForm = Object.fromEntries(fields.map((f) => [f.name, ""]));

export default function SignUp() {
  const [form, setForm] = useState(initialForm);
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (form.password.length < 6) {
    setError("Password must be at least 6 characters.");
    return;
  }
  if (form.password !== form.confirmPassword) {
    setError("Passwords do not match.");
    return;
  }


  try {
    setError("");
    setLoading(true);
    const cred = await createUserWithEmailAndPassword(auth, form.email, form.password);

    await updateProfile(cred.user, {
      displayName: `${form.firstName} ${form.lastName}`,
    });


    await setDoc(doc(db, "users", cred.user.uid), {
      firstName: form.firstName,
      lastName: form.lastName,
      username: form.username,
      email: form.email,
      createdAt: serverTimestamp(),
    });
await loadProfile();
    navigate("/dashboard");
  } catch (err) {
    const messages = {
      "auth/email-already-in-use": "This email is already registered.",
      "auth/invalid-email": "Please enter a valid email.",
      "auth/weak-password": "Password must be at least 6 characters.",
    };
    setError(messages[err.code] || "Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="signup">
      <div className="signup__card">
        <div className="signup__art">
          <img src="/hero-signup.png" alt="" />
        </div>

        <form className="signup__form" onSubmit={handleSubmit}>
          <h1 className="signup__title">Sign Up</h1>

          {fields.map(({ name, type, placeholder, icon, autoComplete }) => (
            <div className="signup__field" key={name}>
              <img src={icon} alt="" width="28" height="28" />
              <input
                className="signup__input"
                name={name}
                type={type}
                placeholder={placeholder}
                aria-label={placeholder}
                autoComplete={autoComplete}
                value={form[name]}
                onChange={handleChange}
                required
              />
            </div>
          ))}

          <label className="signup__terms">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            I agree to all terms
          </label>

          {error && (
            <p className="signup__error" role="alert">
              {error}
            </p>
          )}

          <button className="signup__btn" type="submit" disabled={!agree || loading}>
            {loading ? "Registering..." : "Register"}
          </button>

          <p className="signup__switch">
            Already have an account? <a href="/signin">Sign In</a>
          </p>
        </form>
      </div>
    </main>
  );
}