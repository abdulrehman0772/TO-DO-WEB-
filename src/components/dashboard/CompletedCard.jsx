import { useState } from "react";
import CompletedItem from "./CompletedItem";
import { getTasks, watchTasks } from "../../tasks";

export default function CompletedCard() {
  const [, setTick] = useState(0);
  watchTasks(setTick);

  const tasks = getTasks()
    .filter((t) => t.status === "Completed")
    .sort((a, b) => b.completedAt - a.completedAt);

  return (
    <section className="dash__card dash__completed">
      <div className="dash__card-head">
        <h2 className="dash__card-title">
          <img src="/bookmark.png" alt="" width="22" height="22" />
          Completed Task
        </h2>
      </div>

      <ul className="dash__done-list">
        {tasks.length === 0 && <li className="dash__empty">No completed tasks yet.</li>}
        {tasks.map((task) => (
          <CompletedItem key={task.id} task={task} />
        ))}
      </ul>
    </section>
  );
}