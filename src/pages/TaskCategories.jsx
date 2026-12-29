import DashboardHeader from "../components/dashboard/DashboardHeader";
import Sidebar from "../components/dashboard/Sidebar";
import CategoryList from "../components/categories/CategoryList";
import CategoryDetail from "../components/categories/CategoryDetail";
import "./Dashboard.css";
import "./Settings.css";
import "./VitalTask.css";

export default function TaskCategories() {
  return (
    <div className="dash settings vital">
      <DashboardHeader />

      <div className="dash__body">
        <Sidebar active="Task Categories" />

        <section className="dash__main vital__main">
          <CategoryList />
          <CategoryDetail />
        </section>
      </div>
    </div>
  );
}