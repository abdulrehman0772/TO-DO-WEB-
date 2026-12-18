import { useNavigate } from "react-router-dom";
import FormField from "./FormField";

const fields = [
  { id: "firstName", label: "First Name", type: "text" },
  { id: "lastName", label: "Last Name", type: "text" },
  { id: "email", label: "Email Address", type: "email" },
  { id: "contact", label: "Contact Number", type: "tel" },
  { id: "position", label: "Position", type: "text" },
];

export default function AccountForm() {
  const navigate = useNavigate();

  return (
    <form className="account__form" onSubmit={(e) => e.preventDefault()}>
      {fields.map(({ id, label, type }) => (
        <FormField key={id} id={id} label={label} type={type} />
      ))}

      <div className="account__buttons">
        <button className="account__btn" type="submit">Update Info</button>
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