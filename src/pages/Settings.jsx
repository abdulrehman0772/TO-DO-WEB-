import DashboardHeader from "../components/dashboard/DashboardHeader";
import Sidebar from "../components/dashboard/Sidebar";
import AccountCard from "../components/settings/AccountCard";
import "./Dashboard.css";
import "./Settings.css";

export default function Settings() {
  return (
    <div className="dash settings">
      <DashboardHeader />

      <div className="dash__body">
        <Sidebar active="Settings" />

        <section className="dash__main">
          <AccountCard />
        </section>
      </div>
    </div>
  );
}