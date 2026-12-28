import { useNavigate } from "react-router-dom";

export default function AccountHeader() {
  const navigate = useNavigate();

  return (
    <div className="account__top">
      <h1 className="account__title">Account Information</h1>
      <button className="account__back" type="button" onClick={() => navigate("/dashboard")}>
        Go Back
      </button>
    </div>
  );
}