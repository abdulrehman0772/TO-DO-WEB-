import DashboardHeader from "../components/dashboard/DashboardHeader";
import Sidebar from "../components/dashboard/Sidebar";
import PasswordCard from "../components/settings/PasswordCard";
import "./Dashboard.css";
import "./Settings.css";

export default function ChangePassword() {
  return (
    <div className="dash settings">
      <DashboardHeader />

      <div className="dash__body">
        <Sidebar active="" />

        <section className="dash__main">
          <PasswordCard />
        </section>
      </div>
    </div>
  );
}