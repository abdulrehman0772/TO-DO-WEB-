import AccountHeader from "./AccountHeader";
import UserSummary from "./UserSummary";
import AccountForm from "./AccountForm";

export default function AccountCard() {
  return (
    <section className="account">
      <AccountHeader />
      <UserSummary />
      <AccountForm />
    </section>
  );
}