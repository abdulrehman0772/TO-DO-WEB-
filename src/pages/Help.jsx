import DashboardHeader from "../components/dashboard/DashboardHeader";
import Sidebar from "../components/dashboard/Sidebar";
import HelpList from "../components/help/HelpList";
import HelpDetail from "../components/help/HelpDetail";
import "./Dashboard.css";
import "./Settings.css";
import "./VitalTask.css";
import "./Help.css";

export default function Help() {
  return (
    <div className="dash settings vital">
      <DashboardHeader />

      <div className="dash__body">
        <Sidebar active="Help" />

        <section className="dash__main vital__main">
          <HelpList />
          <HelpDetail />
        </section>
      </div>
    </div>
  );
}