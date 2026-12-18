import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";

const units = [
  ["Days", "03"],
  ["Hours", "23"],
  ["Minutes", "19"],
  ["Seconds", "56"],
];

export default function FlashSales() {
  return (
    <section className="flash">
      <div className="flash__head">
        <div>
          <div className="flash__tag">
            <span className="flash__tag-bar" />
            Today's
          </div>

          <div className="flash__row">
            <h2 className="flash__title">Flash Sales</h2>

            <div className="countdown">
              {units.map(([label, value], i) => (
                <div className="countdown__group" key={label}>
                  <div className="countdown__unit">
                    <span className="countdown__label">{label}</span>
                    <span className="countdown__value">{value}</span>
                  </div>
                  {i < units.length - 1 && <span className="countdown__sep">:</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flash__nav">
          <button className="flash__prev" type="button" aria-label="Previous">
            <img src="/LeftArrow.png" alt="" width="24" height="24" />
          </button>
          <button className="flash__next" type="button" aria-label="Next">
            <img src="/RightArrow.png" alt="" width="24" height="24" />
          </button>
        </div>
      </div>

      <Swiper
        className="flash__swiper"
        modules={[Navigation]}
        slidesPerView="auto"
        spaceBetween={30}
        navigation={{ prevEl: ".flash__prev", nextEl: ".flash__next" }}
      >
        <SwiperSlide className="flash__slide">
          <img src="/FD1.png" alt="" width="270" height="350" />
        </SwiperSlide>
        <SwiperSlide className="flash__slide">
          <img src="/FD2.png" alt="" width="270" height="350" />
        </SwiperSlide>
        <SwiperSlide className="flash__slide">
          <img src="/FD3.png" alt="" width="270" height="350" />
        </SwiperSlide>
        <SwiperSlide className="flash__slide">
          <img src="/FD4.png" alt="" width="270" height="350" />
        </SwiperSlide>
        <SwiperSlide className="flash__slide">
          <img src="/FD1.png" alt="" width="270" height="350" />
        </SwiperSlide>
        <SwiperSlide className="flash__slide">
          <img src="/FD2.png" alt="" width="270" height="350" />
        </SwiperSlide>
        <SwiperSlide className="flash__slide">
          <img src="/FD3.png" alt="" width="270" height="350" />
        </SwiperSlide>
        <SwiperSlide className="flash__slide">
          <img src="/FD4.png" alt="" width="270" height="350" />
        </SwiperSlide>
      </Swiper>

      <div className="flash__more">
        <button className="btn-red" type="button">View All Products</button>
      </div>
    </section>
  );
}