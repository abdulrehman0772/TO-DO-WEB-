import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { auth } from "./firebase";
import "./index.css";
import App from "./App.jsx";

auth.authStateReady().then(() => {
  createRoot(document.getElementById("root")).render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
});