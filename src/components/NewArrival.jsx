export default function NewArrival() {
  return (
    <section className="arrival">
      <div className="flash__head">
        <div>
          <div className="flash__tag">
            <span className="flash__tag-bar" />
            Featured
          </div>
          <h2 className="flash__title cat__title">New Arrival</h2>
        </div>
      </div>

      <div className="arrival__grid">
        <img className="arrival__big" src="/NA1.png" alt="" width="570" height="600" />
        <img className="arrival__wide" src="/NA2.png" alt="" width="570" height="285" />
        <img className="arrival__small" src="/NA3.png" alt="" width="270" height="285" />
        <img className="arrival__small" src="/NA4.png" alt="" width="270" height="285" />
      </div>
    </section>
  );
}