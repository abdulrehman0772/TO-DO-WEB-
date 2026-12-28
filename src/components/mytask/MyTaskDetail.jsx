import { useState } from "react";
import { deleteTask, formatDate, getSelectedAnyTask, watchTasks } from "../../tasks";
import EditTaskDialog from "../dashboard/EditTaskDialog";
const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");


export default function MyTaskDetail() {
  const [, setTick] = useState(0);
  watchTasks(setTick);
const [editing, setEditing] = useState(false);
  const task = getSelectedAnyTask();

  if (!task) {
    return (
      <section className="vital__detail">
        <p className="dash__empty">Select a task to see its details.</p>
      </section>
    );
  }

  const { id, title, description, priority, status, date, image } = task;

  const handleDelete = () => {
    if (!window.confirm("Delete this task?")) return;
    deleteTask(id).catch((err) => console.error(err));
  };

  return (
    <section className="vital__detail">
      <div className="vital__head">
        {image && <img className="vital__img" src={image} alt="" />}

        <div className="vital__info">
          <h2 className="vital__name">{title}</h2>
          <p>
            Priority:{" "}
            <b className={`task__priority task__priority--${slug(priority)}`}>{priority}</b>
          </p>
          <p>
            Status: <b className={`status status--${slug(status)}`}>{status}</b>
          </p>
          <p className="vital__created">Created on: {formatDate(date)}</p>
        </div>
      </div>

      <p className="vital__desc">
        <strong>Task Description:</strong> {description}
      </p>

      <div className="vital__actions">
        <button type="button" aria-label="Delete task" onClick={handleDelete}>
          <img src="/delete-icon.png" alt="" width="32" height="32" />
        </button>
        <button type="button" aria-label="Edit task" onClick={() => setEditing(true)}>
  <img src="/completed-icon.png" alt="" width="32" height="32" />
</button>
        <button type="button" aria-label="Edit task">
          <img src="/tick-white.png" alt="" width="32" height="32" />
        </button>
      </div>
       
      {editing && (
        <EditTaskDialog key={id} task={task} onClose={() => setEditing(false)} />
      )}
    </section>
  );
}