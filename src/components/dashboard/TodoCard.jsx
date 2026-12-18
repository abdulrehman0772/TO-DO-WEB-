import TaskItem from "./TaskItem";
import { todoTasks } from "../../data/dashboardData";

export default function TodoCard() {
  const todoDate = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
  });

  return (
    <section className="dash__card dash__todo">
      <div className="dash__card-head">
        <h2 className="dash__card-title">
          <img src="/icon-todo.png" alt="" width="22" height="22" />
          To-Do
        </h2>
        <button className="dash__add" type="button">
          <img src="/icon-add.png" alt="" width="14" height="14" />
          Add task
        </button>
      </div>

      <p className="dash__todo-date">
        <strong>{todoDate}</strong> <span>• Today</span>
      </p>

      <ul className="dash__tasks">
        {todoTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </section>
  );
}