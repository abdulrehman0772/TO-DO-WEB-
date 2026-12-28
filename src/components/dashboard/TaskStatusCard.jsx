import { useState } from "react";
import DonutChart from "./DonutChart";
import { getTasks, watchTasks } from "../../tasks";

const percent = (n, total) => (total ? Math.round((n / total) * 100) : 0);

export default function TaskStatusCard() {
  const [, setTick] = useState(0);
  watchTasks(setTick);

  const tasks = getTasks();
  const total = tasks.length;
  const count = (status) => tasks.filter((t) => t.status === status).length;

  const stats = [
    { label: "Completed", value: percent(count("Completed"), total), color: "#05A301" },
    { label: "In Progress", value: percent(count("In Progress"), total), color: "#0225FF" },
    { label: "Not Started", value: percent(count("Not Started"), total), color: "#F21E1E" },
  ];

  return (
    <section className="dash__card dash__status">
      <div className="dash__card-head">
        <h2 className="dash__card-title">
          <img src="/checkmark.png" alt="" width="22" height="22" />
          Task Status
        </h2>
      </div>

      <div className="dash__donuts">
        {stats.map(({ label, value, color }) => (
          <div className="dash__donut" key={label}>
            <DonutChart value={value} color={color} />
            <span className="dash__legend">
              <i style={{ background: color }} />
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}