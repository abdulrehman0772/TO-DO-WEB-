import { auth } from "../../firebase";

export default function UserSummary() {
  const user = auth.currentUser;

  return (
    <div className="account__user">
      <h2>{user?.displayName || "User"}</h2>
      <p>{user?.email}</p>
    </div>
  );
}