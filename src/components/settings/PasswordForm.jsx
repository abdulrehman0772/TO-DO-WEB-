import FormField from "./FormField";

const fields = [
  { id: "currentPassword", label: "Current Password" },
  { id: "newPassword", label: "New Password" },
  { id: "confirmPassword", label: "Confirm Password" },
];

export default function PasswordForm() {
  return (
    <form
      className="account__form account__form--password"
      onSubmit={(e) => e.preventDefault()}
    >
      {fields.map(({ id, label }) => (
        <FormField key={id} id={id} label={label} type="password" />
      ))}

      <div className="account__buttons">
        <button className="account__btn account__btn--update" type="submit">
          Update Password
        </button>
        <button className="account__btn account__btn--cancel" type="button">
          Cancel
        </button>
      </div>
    </form>
  );
}