import DashboardHeader from "../components/dashboard/DashboardHeader";
import Sidebar from "../components/dashboard/Sidebar";
import VitalList from "../components/vital/VitalList";
import VitalDetail from "../components/vital/VitalDetail";
import "./Dashboard.css";
import "./Settings.css";
import "./VitalTask.css";

export default function VitalTask() {
  return (
    <div className="dash settings vital">
      <DashboardHeader />

      <div className="dash__body">
        <Sidebar active="Vital Task" />

        <section className="dash__main vital__main">
          <VitalList />
          <VitalDetail />
        </section>
      </div>
    </div>
  );
}