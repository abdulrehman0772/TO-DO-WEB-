const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");

export default function TaskItem({ task }) {
  const { title, text, priority, status, created, image } = task;

  return (
    <li className="task">
      <span className={`task__dot task__dot--${slug(status)}`} />
      <button className="task__more" type="button" aria-label="More options">
        •••
      </button>

      <div className="task__text">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <img className="task__img" src={image} alt="" width="88" height="88" />

      <div className="task__meta">
        <span>
          Priority: <b className="task__priority">{priority}</b>
        </span>
        <span>
          Status: <b className={`status status--${slug(status)}`}>{status}</b>
        </span>
        <span className="task__created">Created on: {created}</span>
      </div>
    </li>
  );
}