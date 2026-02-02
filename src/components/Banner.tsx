import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { swiper, swiper2, swiperText } from "../assets/images";

import "swiper/css";
import { useNavigate } from "react-router-dom";

function Banner() {
  const navigate = useNavigate();
  return (
    <div className="rounded-2xl relative h-full">
      <Swiper
        loop={true}
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        className="
          h-full mb-12
          [&_.swiper-pagination]:static!
          [&_.swiper-pagination]:mt-3!
          [&_.swiper-pagination]:mb-10!

         [&_.swiper-pagination-bullet]:bg-gray-300!
          [&_.swiper-pagination-bullet]:opacity-100!
          [&_.swiper-pagination-bullet]:w-2!
          [&_.swiper-pagination-bullet]:h-2!
          [&_.swiper-pagination-bullet]:rounded!
         [&_.swiper-pagination-bullet-active]:bg-blue-900!
  "
      >
        <SwiperSlide>
          <div className="w-full h-full flex justify-center items-center overflow-hidden">
            <img className="w-1/2 h-187.5 object-cover" src={swiper} alt="" />
            <div className="w-1/2 relative">
              <img
                className="w-full h-187.5 object-cover"
                src={swiper2}
                alt=""
              />
              <img
                onClick={() => navigate("/goBack")}
                className="absolute top-50 left-50"
                src={swiperText}
                alt=""
              />
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full flex justify-center items-center overflow-hidden">
            <img className="w-1/2 h-187.5 object-cover" src={swiper} alt="" />
            <div className="w-1/2 relative">
              <img
                className="w-full h-187.5 object-cover"
                src={swiper2}
                alt=""
              />
              <img
                onClick={() => navigate("/goBack")}
                className="absolute top-50 left-50"
                src={swiperText}
                alt=""
              />
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full flex justify-center items-center overflow-hidden">
            <img className="w-1/2 h-187.5 object-cover" src={swiper} alt="" />
            <div className="w-1/2 relative">
              <img
                className="w-full h-187.5 object-cover"
                src={swiper2}
                alt=""
              />
              <img
                onClick={() => navigate("/goBack")}
                className="absolute top-50 left-50"
                src={swiperText}
                alt=""
              />
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full flex justify-center items-center overflow-hidden">
            <img className="w-1/2 h-187.5 object-cover" src={swiper} alt="" />
            <div className="w-1/2 relative">
              <img
                className="w-full h-187.5 object-cover"
                src={swiper2}
                alt=""
              />
              <img
                onClick={() => navigate("/goBack")}
                className="absolute top-50 left-50"
                src={swiperText}
                alt=""
              />
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default Banner;
