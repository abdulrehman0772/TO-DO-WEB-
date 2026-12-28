import { useNavigate } from "react-router-dom";

export default function PasswordHeader() {
  const navigate = useNavigate();

  return (
    <div className="account__top">
      <h1 className="account__title account__title--short">Change Password</h1>
      <button className="account__back" type="button" onClick={() => navigate("/settings")}>
        Go Back
      </button>
    </div>
  );
}