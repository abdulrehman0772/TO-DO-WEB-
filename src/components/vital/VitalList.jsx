import { useState } from "react";
import VitalItem from "./VitalItem";
import { getSelectedTask, getVitalTasks, watchTasks } from "../../tasks";

export default function VitalList() {
  const [, setTick] = useState(0);
  watchTasks(setTick);

  const tasks = getVitalTasks();
  const selectedId = getSelectedTask()?.id;

  return (
    <section className="vital__list">
      <h2 className="vital__title">Vital Tasks</h2>

      <ul className="vital__items">
        {tasks.length === 0 && (
          <li className="dash__empty">No extreme priority tasks yet.</li>
        )}
        {tasks.map((task) => (
          <li key={task.id}>
            <VitalItem task={task} selected={task.id === selectedId} />
          </li>
        ))}
      </ul>
    </section>
  );
}