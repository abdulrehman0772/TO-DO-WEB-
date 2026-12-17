const services = [
  {
    icon: "/icon1.png",
    title: "Free and fast delivery",
    text: "Free delivery for all orders over $140",
  },
  {
    icon: "/icon2.png",
    title: "24/7 customer service",
    text: "Friendly 24/7 customer support",
  },
  {
    icon: "/icon3.png",
    title: "Money back guarantee",
    text: "We return money within 30 days",
  },
];


export default function NewArrival() {
  return (
     <>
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
    <section className="services">
        {services.map(({ icon, title, text }) => (
          <div className="services__item" key={title}>
            <img src={icon} alt="" width="80" height="80" />
            <h3 className="services__title">{title}</h3>
            <p className="services__text">{text}</p>
          </div>
        ))}
      </section>
    </>
  );
}