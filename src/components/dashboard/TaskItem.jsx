import { formatDate } from "../../tasks";

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");

export default function TaskItem({ task }) {
  const { title, description, priority, status, date, image } = task;

  return (
    <li className={image ? "task" : "task task--no-image"}>
      <span className={`task__dot task__dot--${slug(status)}`} />
      <span className="task__more" aria-hidden="true">•••</span>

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