export default function BestSelling() {
  return (
    <>
    <section className="best">
      <div className="flash__head">
        <div>
          <div className="flash__tag">
            <span className="flash__tag-bar" />
            This Month
          </div>
          <h2 className="flash__title cat__title">Best Selling Products</h2>
        </div>

        <button className="btn-red btn-red--sm" type="button">View All</button>
      </div>

      <div className="best__list">
        <img src="/BS1.png" alt="" width="270" height="350" />
        <img src="/BS2.png" alt="" width="270" height="350" />
        <img src="/BS3.png" alt="" width="270" height="350" />
        <img src="/BS4.png" alt="" width="270" height="350" />
      </div>
    </section>
     <img
        className="best__banner"
        src="/banner-music.png"
        alt=""
        width="1170"
        height="500"
      />
    </>
  );
}
 