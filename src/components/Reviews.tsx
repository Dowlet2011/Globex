import { Link } from "react-router-dom";
import 'swiper/css'
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { arrowLeft, arrowRight } from "../assets/images";
import ReviewMessages from "./ReviewMessages";

function Reviews() {
  return (
    <div className="my-12 px-10">
      <Link
        to={"/goBack"}
        className="text-[32px] font-serif font-[550] text-custom-gray-200 mb-10 block"
      >
        What Our Customer Says
      </Link>
      <Swiper
        loop={true}
        centeredSlides={true}
        slidesPerView={1.9}
        spaceBetween={50}
        modules={[Autoplay, Navigation]}
        navigation={{
          nextEl: ".btn-next",
          prevEl: ".btn-prev",
        }}
        className="h-90 flex items-center"
      >
        <SwiperSlide>
          <ReviewMessages />
        </SwiperSlide>
        <SwiperSlide>
          <ReviewMessages />
        </SwiperSlide>
        <SwiperSlide>
          <ReviewMessages />
        </SwiperSlide>
        <SwiperSlide>
          <ReviewMessages />
        </SwiperSlide>
        <SwiperSlide>
          <ReviewMessages />
        </SwiperSlide>

        <button className="btn-prev absolute left-0 top-1/2 z-20 p-2 cursor-pointer">
          <img
            className="bg-black/60 hover:bg-black transition rounded-full w-12 h-12 p-3"
            src={arrowLeft}
            alt="Prev"
          />
        </button>
        <button className="btn-next absolute right-0 top-1/2 z-20 p-2 cursor-pointer">
          <img
            className="bg-black/60 hover:bg-black transition rounded-full w-12 h-12 p-3"
            src={arrowRight}
            alt="Next"
          />
        </button>
      </Swiper>
    </div>
  );
}

export default Reviews;
