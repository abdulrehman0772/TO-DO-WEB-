import { auth } from "../../firebase";

export default function UserSummary() {
  const user = auth.currentUser;

  return (
    <div className="account__user">
      <h2>Sundar Gurung</h2>
      <p>sundargurung360@gmail.com</p>
    </div>
  );
}