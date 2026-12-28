export default function FormField({
  id,
  label,
  type = "text",
  defaultValue,
  readOnly,
  autoComplete,
}) {
  return (
    <div className="account__field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        defaultValue={defaultValue}
        readOnly={readOnly}
        autoComplete={autoComplete}
      />
    </div>
  );
}