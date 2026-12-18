export default function FormField({ id, label, type }) {
  return (
    <div className="account__field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} type={type} />
    </div>
  );
}