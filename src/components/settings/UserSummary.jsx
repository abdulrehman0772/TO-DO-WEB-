import { useState } from "react";
import { auth } from "../../firebase";
import { getProfile, watchProfile } from "../../profile";

export default function UserSummary() {
  const [, setTick] = useState(0);
  watchProfile(setTick);

  const { firstName, lastName } = getProfile();
  const name = `${firstName} ${lastName}`.trim() || "User";

  return (
    <div className="account__user">
      <h2>{name}</h2>
      <p>{auth.currentUser?.email}</p>
    </div>
  );
}