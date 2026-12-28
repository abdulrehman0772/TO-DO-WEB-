import DashboardHeader from "../components/dashboard/DashboardHeader";
import Sidebar from "../components/dashboard/Sidebar";
import MyTaskList from "../components/mytask/MyTaskList";
import MyTaskDetail from "../components/mytask/MyTaskDetail";
import "./Dashboard.css";
import "./Settings.css";
import "./VitalTask.css";

export default function MyTask() {
  return (
    <div className="dash settings vital">
      <DashboardHeader />

      <div className="dash__body">
        <Sidebar active="My Task" />

        <section className="dash__main vital__main">
          <MyTaskList />
          <MyTaskDetail />
        </section>
      </div>
    </div>
  );
}