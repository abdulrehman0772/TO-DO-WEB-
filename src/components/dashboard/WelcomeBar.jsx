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
         <img src="/avatar5.png" alt="" width="38" height="38" />
        
       
        <button className="dash__invite" type="button">
          <img src="/invite.png" alt="" width="19.35" height="11.29" />
          Invite
        </button>
      </div>
    </div>
  );
}