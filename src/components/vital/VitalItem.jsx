import { formatDate, selectTask } from "../../tasks";


 const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");

export default function VitalItem({ task, selected }) {
  const { id, title, description, priority, status, date, image } = task;

  const classes = ["task", "vital-item"];
  if (!image) classes.push("task--no-image");
  if (selected) classes.push("is-selected");

  return (
    <div
      className={classes.join(" ")}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={() => selectTask(id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectTask(id);
        }
      }}
    >
      <span className={`task__dot task__dot--${slug(priority)}`} />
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
    </div>
  );
}