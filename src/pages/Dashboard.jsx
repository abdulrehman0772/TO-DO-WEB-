import DashboardHeader from "../components/dashboard/DashboardHeader";
import Sidebar from "../components/dashboard/Sidebar";
import WelcomeBar from "../components/dashboard/WelcomeBar";
import TodoCard from "../components/dashboard/TodoCard";
import TaskStatusCard from "../components/dashboard/TaskStatusCard";
import CompletedCard from "../components/dashboard/CompletedCard";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dash">
      <DashboardHeader />

      <div className="dash__body">
        <Sidebar />

        <section className="dash__main">
          <WelcomeBar />

          <div className="dash__panel">
            <TodoCard />

            <div className="dash__right">
              <TaskStatusCard />
              <CompletedCard />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}