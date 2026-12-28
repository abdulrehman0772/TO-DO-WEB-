import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormField from "./FormField";
import { getProfile, saveProfile } from "../../profile";

export default function AccountForm() {
  const navigate = useNavigate();
  const [message, setMessage] = useState({ type: "", text: "" });
  const [saving, setSaving] = useState(false);

  const profile = getProfile();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData(e.currentTarget);
    const firstName = data.get("firstName").trim();
    const lastName = data.get("lastName").trim();
    const contact = data.get("contact").trim();
    const position = data.get("position").trim();

    if (!firstName || !lastName) {
      setMessage({ type: "error", text: "First name and last name are required." });
      return;
    }
    if (contact && !/^[0-9+\-\s()]{7,20}$/.test(contact)) {
      setMessage({ type: "error", text: "Please enter a valid contact number." });
      return;
    }

    try {
      setSaving(true);
      setMessage({ type: "", text: "" });
      await saveProfile({ firstName, lastName, contact, position });
      setMessage({ type: "success", text: "Your information has been updated." });
    } catch (err) {
      console.error(err);
      setMessage({
        type: "error",
        text: `Could not save your information (${err.code || "error"}).`,
      });
    }
    setSaving(false);
  };

  return (
    <form className="account__form" onSubmit={handleSubmit} noValidate>
      <FormField id="firstName" label="First Name" defaultValue={profile.firstName} autoComplete="given-name" />
      <FormField id="lastName" label="Last Name" defaultValue={profile.lastName} autoComplete="family-name" />
      <FormField id="email" label="Email Address" type="email" defaultValue={profile.email} readOnly />
      <FormField id="contact" label="Contact Number" type="tel" defaultValue={profile.contact} autoComplete="tel" />
      <FormField id="position" label="Position" defaultValue={profile.position} />

      {message.text && (
        <p className={`account__msg account__msg--${message.type}`} role="status">
          {message.text}
        </p>
      )}

      <div className="account__buttons">
        <button className="account__btn" type="submit" disabled={saving}>
          {saving ? "Saving..." : "Update Info"}
        </button>
        <button
          className="account__btn"
          type="button"
          onClick={() => navigate("/change-password")}
        >
          Change Password
        </button>
      </div>
    </form>
  );
}