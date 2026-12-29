import { useState } from "react";
import ContactCard from "./ContactCard";
import { helpTopics } from "../../data/helpData";
import { getSelectedTopic, selectTopic, watchHelp } from "../../helpState";

export default function HelpList() {
  const [, setTick] = useState(0);
  watchHelp(setTick);

  const selected = getSelectedTopic();

  return (
    <section className="vital__list help__list">
      <h2 className="vital__title">Help Topics</h2>

      <ul className="help__topics">
        {helpTopics.map(({ id, title }) => (
          <li key={id}>
            <button
              type="button"
              className={id === selected.id ? "help__topic is-selected" : "help__topic"}
              aria-pressed={id === selected.id}
              onClick={() => selectTopic(id)}
            >
              {title}
            </button>
          </li>
        ))}
      </ul>

      <ContactCard />
    </section>
  );
}