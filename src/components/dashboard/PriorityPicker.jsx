import { useState } from "react";

const options = [
  { value: "Extreme", color: "#F21E1E" },
  { value: "Moderate", color: "#3ABEFF" },
  { value: "Low", color: "#05A301" },
];

export default function PriorityPicker({ initial = "" }) {
  const [priority, setPriority] = useState(initial);

  return (
    <div className="atd__priority" role="group" aria-label="Priority">
      <span className="atd__label">Priority</span>

      <div className="atd__priority-row">
        {options.map(({ value, color }) => (
          <label className="atd__option" key={value}>
            <i style={{ background: color }} />
            {value}
            <input
              type="checkbox"
              checked={priority === value}
              onChange={() => setPriority(value)}
            />
          </label>
        ))}
      </div>

      <input type="hidden" name="priority" value={priority} />
    </div>
  );
}