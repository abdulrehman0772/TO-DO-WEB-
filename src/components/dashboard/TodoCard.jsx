import { useState } from "react";
import TaskItem from "./TaskItem";
import AddTaskDialog from "./AddTaskDialog";
import { getTasks, watchTasks } from "../../tasks";

export default function TodoCard() {
  const [, setTick] = useState(0);
  const [open, setOpen] = useState(false);
  watchTasks(setTick);

  const tasks = getTasks().filter((t) => t.status !== "Completed");

  const todoDate = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
  });

  return (
    <section className="dash__card dash__todo">
      <div className="dash__card-head">
        <h2 className="dash__card-title">
          <img src="/Pending.png" alt="" width="22" height="22" />
          To-Do
        </h2>
        <button className="dash__add" type="button" onClick={() => setOpen(true)}>
          <img src="/plus-icon.png" alt="" width="14" height="14" />
          Add task
        </button>
      </div>

      <p className="dash__todo-date">
        <strong>{todoDate}</strong> <span>• Today</span>
      </p>

      <ul className="dash__tasks">
        {tasks.length === 0 && (
          <li className="dash__empty">No tasks yet. Click “Add task” to create one.</li>
        )}
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>

      {open && <AddTaskDialog onClose={() => setOpen(false)} />}
    </section>
  );
}