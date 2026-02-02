import { Link } from "react-router-dom";
import { levis, productImages } from "../assets/images";
import products from "../data/product.json";

import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

function DealsOfTheDay() {
  return (
    <>
      <div className="px-10 my-8">
        <Link
          to={"/goBack"}
          className="text-[32px] font-serif font-[550] text-custom-gray-200"
        >
          Deals Of The Day
        </Link>
      </div>
      <Swiper
        loop={true}
        slidesPerView={4}
        speed={5000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]}
        className="w-full flex items-center justify-center my-10"
      >
        {products.map((product, key) => {
          const image = (productImages as any)[product.image];

          return (
            <SwiperSlide key={key} className="pb-4 px-8">
              <div className="flex flex-col items-center rounded-xl overflow-hidden shadow-xs bg-white">
                <img
                  className="w-full h-full hover:scale-105 transition-all duration-500"
                  src={image}
                  alt=""
                />
                <img className="w-35 py-5" src={levis} alt="" />
                <h1 className="font-serif text-custom-gray-200 text-3xl font-semibold my-3">
                  Best of Styles
                </h1>
                <h1 className="font-serif text-custom-gray-200 text-xl mb-3">
                  Best of Styles
                </h1>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </>
  );
}

export default DealsOfTheDay;
