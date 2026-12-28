import { useState } from "react";
import { advanceTask, deleteTask, formatDate } from "../../tasks";

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");

const nextLabel = {
  "Not Started": "Mark as In Progress",
  "In Progress": "Mark as Completed",
};

export default function TaskItem({ task }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { id, title, description, priority, status, date, image } = task;

  const handleStatus = () => {
    setMenuOpen(false);
    advanceTask(id).catch((err) => console.error(err));
  };

  const handleDelete = () => {
    if (!window.confirm("Delete this task?")) return;
    deleteTask(id).catch((err) => console.error(err));
  };

  return (
    <li className={image ? "task" : "task task--no-image"}>
      <span className={`task__dot task__dot--${slug(priority)}`} />

      <button
        className="task__more"
        type="button"
        aria-label="More options"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        •••
      </button>

      {menuOpen && (
        <div className="task__menu">
          {nextLabel[status] && (
            <button className="task__menu-action" type="button" onClick={handleStatus}>
              {nextLabel[status]}
            </button>
          )}
          <button type="button" onClick={handleDelete}>Delete</button>
        </div>
      )}

      <div className="task__text">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      {image && <img className="task__img" src={image} alt="" width="88" height="88" />}

      <div className="task__meta">
        <span>
          Priority:{" "}
          <b className={`task__priority task__priority--${slug(priority)}`}>{priority}</b>
        </span>
        <span>
          Status: <b className={`status status--${slug(status)}`}>{status}</b>
        </span>
        <span className="task__created">Created on: {formatDate(date)}</span>
      </div>
    </li>
  );
}