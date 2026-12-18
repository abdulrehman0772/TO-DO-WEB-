import FormField from "./FormField";

const fields = [
  { id: "firstName", label: "First Name", type: "text" },
  { id: "lastName", label: "Last Name", type: "text" },
  { id: "email", label: "Email Address", type: "email" },
  { id: "contact", label: "Username", type: "tel" },
  { id: "position", label: "Contact Number", type: "text" },
];

export default function AccountForm() {
  return (
    <form className="account__form" onSubmit={(e) => e.preventDefault()}>
      {fields.map(({ id, label, type }) => (
        <FormField key={id} id={id} label={label} type={type} />
      ))}

      <div className="account__buttons">
        <button className="account__btn" type="submit">Update Info</button>
        <button className="account__btn" type="button">Change Password</button>
      </div>
    </form>
  );
}