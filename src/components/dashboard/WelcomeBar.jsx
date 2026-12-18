import { auth } from "../../firebase";

export default function WelcomeBar() {
  const firstName = auth.currentUser?.displayName?.split(" ")[0] || "there";

  return (
    <div className="dash__welcome">
      <h1>Welcome back, {firstName} 👋</h1>

      <div className="dash__team">
        <img src="/avatar1.png" alt="" width="38" height="38" />
        <img src="/avatar2.png" alt="" width="38" height="38" />
        <img src="/avatar3.png" alt="" width="38" height="38" />
        <img src="/avatar4.png" alt="" width="38" height="38" />
        <span className="dash__more">+4</span>
        <button className="dash__invite" type="button">
          <img src="/icon-invite.png" alt="" width="16" height="16" />
          Invite
        </button>
      </div>
    </div>
  );
}