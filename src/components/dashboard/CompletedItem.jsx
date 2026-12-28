import { useState } from "react";
import { deleteTask, timeAgo } from "../../tasks";

export default function CompletedItem({ task }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { id, title, description, completedAt, image } = task;

  const handleDelete = () => {
    if (!window.confirm("Delete this task?")) return;
    deleteTask(id).catch((err) => console.error(err));
  };

  return (
    <li className={image ? "done" : "done done--no-image"}>
      <span className="task__dot task__dot--completed" />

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
          <button type="button" onClick={handleDelete}>Delete</button>
        </div>
      )}

      <div className="done__text">
        <h3>{title}</h3>
        <p>{description}</p>
        <p className="done__status">
          Status: <b className="status status--completed">Completed</b>
        </p>
        <p className="done__when">Completed {timeAgo(completedAt)}.</p>
      </div>
      {image && <img className="done__img" src={image} alt="" width="80" height="80" />}
    </li>
  );
}