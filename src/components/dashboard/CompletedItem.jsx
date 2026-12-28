import { timeAgo } from "../../tasks";

export default function CompletedItem({ task }) {
  const { title, description, completedAt, image } = task;

  return (
    <li className={image ? "done" : "done done--no-image"}>
      <span className="task__dot task__dot--completed" />
      <span className="task__more" aria-hidden="true">•••</span>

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