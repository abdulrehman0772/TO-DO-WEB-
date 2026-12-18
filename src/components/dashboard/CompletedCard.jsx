import CompletedItem from "./CompletedItem";
import { completedTasks } from "../../data/dashboardData";

export default function CompletedCard() {
  return (
    <section className="dash__card dash__completed">
      <div className="dash__card-head">
        <h2 className="dash__card-title">
          <img src="/icon-completed.png" alt="" width="22" height="22" />
          Completed Task
        </h2>
      </div>

      <ul className="dash__done-list">
        {completedTasks.map((task) => (
          <CompletedItem key={task.id} task={task} />
        ))}
      </ul>
    </section>
  );
}