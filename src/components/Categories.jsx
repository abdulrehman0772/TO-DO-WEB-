import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";

export default function Categories() {
  return (
    <section className="cat">
      <div className="flash__head">
        <div>
          <div className="flash__tag">
            <span className="flash__tag-bar" />
            Categories
          </div>
          <h2 className="flash__title cat__title">Browse By Category</h2>
        </div>

        <div className="flash__nav">
          <button className="cat__prev" type="button" aria-label="Previous">
            <img src="LeftArrow.png" alt="" width="24" height="24" />
          </button>
          <button className="cat__next" type="button" aria-label="Next">
            <img src="RightArrow.png" alt="" width="24" height="24" />
          </button>
        </div>
      </div>

      <Swiper
        className="cat__swiper"
        modules={[Navigation]}
        slidesPerView="auto"
        spaceBetween={30}
        navigation={{ prevEl: ".cat__prev", nextEl: ".cat__next" }}
      >
        <SwiperSlide className="cat__slide">
          <img src="/CT1.png" alt="" width="170" height="145" />
        </SwiperSlide>
        <SwiperSlide className="cat__slide">
          <img src="/CT2.png" alt="" width="170" height="145" />
        </SwiperSlide>
        <SwiperSlide className="cat__slide">
          <img src="/CT3.png" alt="" width="170" height="145" />
        </SwiperSlide>
        <SwiperSlide className="cat__slide">
          <img src="/CT4.png" alt="" width="170" height="145" />
        </SwiperSlide>
        <SwiperSlide className="cat__slide">
          <img src="/CT5.png" alt="" width="170" height="145" />
        </SwiperSlide>
        <SwiperSlide className="cat__slide">
          <img src="/CT6.png" alt="" width="170" height="145" />
        </SwiperSlide>
      </Swiper>
    </section>
  );
}