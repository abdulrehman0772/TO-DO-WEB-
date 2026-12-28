import { useState } from "react";
import VitalItem from "../vital/VitalItem";
import { getSelectedAnyTask, getTasks, watchTasks } from "../../tasks";

export default function MyTaskList() {
  const [, setTick] = useState(0);
  watchTasks(setTick);

  const tasks = getTasks();
  const selectedId = getSelectedAnyTask()?.id;

  return (
    <section className="vital__list">
      <h2 className="vital__title">My Tasks</h2>

      <ul className="vital__items">
        {tasks.length === 0 && <li className="dash__empty">No tasks yet.</li>}
        {tasks.map((task) => (
          <li key={task.id}>
            <VitalItem task={task} selected={task.id === selectedId} />
          </li>
        ))}
      </ul>
    </section>
  );
}