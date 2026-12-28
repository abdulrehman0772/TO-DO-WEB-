import { doc, getDoc, setDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { auth, db } from "./firebase";

let profile = null;
const refreshers = new Set();

function notify() {
  refreshers.forEach((refresh) => refresh((n) => n + 1));
}

// a component calls watchProfile(setTick) so it re-renders after a save
export function watchProfile(setTick) {
  refreshers.add(setTick);
}

// reads users/<uid> once, right after login or on app start
export async function loadProfile() {
  const user = auth.currentUser;
  profile = null;

  if (user) {
    try {
      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) profile = snap.data();
    } catch (err) {
      console.error(err);
    }
  }
  notify();
}

export function clearProfile() {
  profile = null;
  notify();
}

// what the forms show: the saved details, with the account's own values as a fallback
export function getProfile() {
  const user = auth.currentUser;
  const parts = (user?.displayName || "").split(" ");

  return {
    firstName: profile?.firstName ?? parts[0] ?? "",
    lastName: profile?.lastName ?? parts.slice(1).join(" "),
    email: user?.email || profile?.email || "",
    contact: profile?.contact ?? "",
    position: profile?.position ?? "",
  };
}

export async function saveProfile({ firstName, lastName, contact, position }) {
  const user = auth.currentUser;
  if (!user) throw new Error("Not logged in");

  const changes = { firstName, lastName, contact, position, email: user.email };

  // merge keeps username and createdAt untouched
  await setDoc(doc(db, "users", user.uid), changes, { merge: true });
  await updateProfile(user, { displayName: `${firstName} ${lastName}` });

  profile = { ...profile, ...changes };
  notify();
}