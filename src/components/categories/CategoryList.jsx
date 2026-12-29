import { useState } from "react";
import VitalItem from "../vital/VitalItem";
import {
  getCategory,
  getCategoryTasks,
  getSelectedCategoryTask,
  getTasks,
  selectCategory,
  watchTasks,
} from "../../tasks";

const categories = [
  { name: "Not Started", dot: "not-started" },
  { name: "In Progress", dot: "in-progress" },
  { name: "Completed", dot: "completed" },
];

export default function CategoryList() {
  const [, setTick] = useState(0);
  const [open, setOpen] = useState(false);
  watchTasks(setTick);

  const category = getCategory();
  const tasks = getCategoryTasks();
  const selectedId = getSelectedCategoryTask()?.id;
  const count = (name) => getTasks().filter((t) => t.status === name).length;

  const choose = (name) => {
    selectCategory(name);
    setOpen(false);
  };

  return (
    <section className="vital__list">
      <div className="catpick">
        <h2 className="vital__title catpick__title">
          <button
            className="catpick__toggle"
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            Task Categories
            <i className={open ? "catpick__chevron is-open" : "catpick__chevron"} />
          </button>
        </h2>

        {open && (
          <ul className="catpick__menu">
            {categories.map(({ name, dot }) => (
              <li key={name}>
                <button
                  type="button"
                  className={name === category ? "is-active" : ""}
                  onClick={() => choose(name)}
                >
                  <i className={`catpick__dot catpick__dot--${dot}`} />
                  {name}
                  <em>{count(name)}</em>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="catpick__current">
        Showing: <b>{category}</b>
      </p>

      <ul className="vital__items">
        {tasks.length === 0 && (
          <li className="dash__empty">No {category.toLowerCase()} tasks yet.</li>
        )}
        {tasks.map((task) => (
          <li key={task.id}>
            <VitalItem task={task} selected={task.id === selectedId} />
          </li>
        ))}
      </ul>
    </section>
  );
}