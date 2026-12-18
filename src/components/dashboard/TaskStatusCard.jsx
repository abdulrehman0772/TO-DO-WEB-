import DonutChart from "./DonutChart";
import { stats } from "../../data/dashboardData";

export default function TaskStatusCard() {
  return (
    <section className="dash__card dash__status">
      <div className="dash__card-head">
        <h2 className="dash__card-title">
          <img src="/icon-status.png" alt="" width="22" height="22" />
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