export default function CompletedItem({ task }) {
  const { title, text, done, image } = task;

  return (
    <li className="done">
      <span className="task__dot task__dot--completed" />
      <button className="task__more" type="button" aria-label="More options">
        •••
      </button>

      <div className="done__text">
        <h3>{title}</h3>
        <p>{text}</p>
        <p className="done__status">
          Status: <b className="status status--completed">Completed</b>
        </p>
        <p className="done__when">Completed {done}</p>
      </div>
      <img className="done__img" src={image} alt="" width="80" height="80" />
    </li>
  );
}