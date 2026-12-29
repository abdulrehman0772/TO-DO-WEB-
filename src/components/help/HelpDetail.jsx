import { useState } from "react";
import { getSelectedTopic, watchHelp } from "../../helpState";

export default function HelpDetail() {
  const [, setTick] = useState(0);
  watchHelp(setTick);

  const { title, intro, steps, tip } = getSelectedTopic();

  return (
    <section className="vital__detail help__detail">
      <h2 className="help__title">{title}</h2>

      <div className="help__body">
        <p className="help__intro">{intro}</p>

        {steps && (
          <ol className="help__steps">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}

        {tip && (
          <p className="help__tip">
            <strong>Tip:</strong> {tip}
          </p>
        )}
      </div>
    </section>
  );
}