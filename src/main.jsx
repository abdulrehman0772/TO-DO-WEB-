import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { auth } from "./firebase";
import { loadProfile } from "./profile";
import { loadTasks } from "./tasks";
import "./index.css";
import App from "./App.jsx";

auth
  .authStateReady()
  .then(loadProfile)
  .then(loadTasks)
  .then(() => {
    createRoot(document.getElementById("root")).render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
  });