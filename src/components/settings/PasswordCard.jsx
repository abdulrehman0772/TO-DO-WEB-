import PasswordHeader from "./PasswordHeader";
import UserSummary from "./UserSummary";
import PasswordForm from "./PasswordForm";

export default function PasswordCard() {
  return (
    <section className="account">
      <PasswordHeader />
      <UserSummary />
      <PasswordForm />
    </section>
  );
}