import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from "firebase/auth";
import { auth } from "../../firebase";
import FormField from "./FormField";

export default function PasswordForm() {
  const navigate = useNavigate();
  const [message, setMessage] = useState({ type: "", text: "" });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    const current = data.get("currentPassword");
    const next = data.get("newPassword");
    const confirm = data.get("confirmPassword");

    if (!current || !next || !confirm) {
      setMessage({ type: "error", text: "Please fill in all three fields." });
      return;
    }
    if (next.length < 6) {
      setMessage({ type: "error", text: "New password must be at least 6 characters." });
      return;
    }
    if (next !== confirm) {
      setMessage({ type: "error", text: "New password and confirm password do not match." });
      return;
    }
    if (next === current) {
      setMessage({ type: "error", text: "New password must be different from the current one." });
      return;
    }

    const user = auth.currentUser;

    try {
      setSaving(true);
      setMessage({ type: "", text: "" });

      // Firebase asks for the current password again before changing it
      const credential = EmailAuthProvider.credential(user.email, current);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, next);

      form.reset();
      setMessage({ type: "success", text: "Your password has been updated." });
    } catch (err) {
      console.error(err);
      const messages = {
        "auth/invalid-credential": "Your current password is incorrect.",
        "auth/wrong-password": "Your current password is incorrect.",
        "auth/weak-password": "New password must be at least 6 characters.",
        "auth/too-many-requests": "Too many attempts. Try again later.",
        "auth/requires-recent-login": "Please log in again, then try once more.",
      };
      setMessage({
        type: "error",
        text: messages[err.code] || `Something went wrong (${err.code || "error"}).`,
      });
    }
    setSaving(false);
  };

  return (
    <form
      className="account__form account__form--password"
      onSubmit={handleSubmit}
      noValidate
    >
      <FormField id="currentPassword" label="Current Password" type="password" autoComplete="current-password" />
      <FormField id="newPassword" label="New Password" type="password" autoComplete="new-password" />
      <FormField id="confirmPassword" label="Confirm Password" type="password" autoComplete="new-password" />

      {message.text && (
        <p className={`account__msg account__msg--${message.type}`} role="status">
          {message.text}
        </p>
      )}

      <div className="account__buttons">
        <button className="account__btn account__btn--update" type="submit" disabled={saving}>
          {saving ? "Updating..." : "Update Password"}
        </button>
        <button
          className="account__btn account__btn--cancel"
          type="button"
          onClick={() => navigate("/settings")}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}