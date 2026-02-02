import { Link, useNavigate } from "react-router-dom";
import "swiper/css";
import { Autoplay, Navigation, Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  arrowLeft,
  arrowRight,
  levis,
  trendingOfferImages,
} from "../assets/images";
import products from "../data/TrendingOffer.json";
import type { Swiper as SwiperType } from "swiper";
import { useState } from "react";

function TrendingOffers() {
  const [thumbs, setThumbs] = useState<SwiperType | null>(null);
  const navigation = useNavigate();

  return (
    <div className="px-10 my-12 relative">
      <Link
        to={"/goBack"}
        className="text-[32px] font-serif font-[550] text-custom-gray-200 mb-8 block"
      >
        Trending Offers
      </Link>

      <Swiper
        loop={true}
        centeredSlides={true}
        slidesPerView={1.8}
        spaceBetween={20}
        modules={[Autoplay, Navigation, Thumbs]}
        navigation={{
          nextEl: ".btn-next",
          prevEl: ".btn-prev",
        }}
        thumbs={{ swiper: thumbs }}
        className="h-140 flex items-center"
      >
        {products.map((item) => {
          const imageFile = (trendingOfferImages as any)[item.imageName];

          return (
            <SwiperSlide key={item.id}>
              {({ isActive }) => (
                <div
                  className={`rounded-xl flex overflow-hidden items-center bg-white shadow-md transition-all duration-500 ${
                    isActive ? "h-125" : "h-100 scale-90"
                  }`}
                >
                  <div className="w-1/2 flex flex-col items-center justify-center p-6">
                    <img className="w-24 mb-4" src={levis} alt="brand" />
                    <h1 className="font-serif text-3xl font-bold my-4 text-center">
                      Min 60% off
                    </h1>
                    <button
                      onClick={() => navigation("goBack")}
                      className="border border-gray-300 rounded-lg px-8 py-2 hover:bg-black hover:text-white transition-colors"
                    >
                      Explore
                    </button>
                  </div>

                  <div className="w-1/2 h-full">
                    <img
                      className="h-full w-full object-cover"
                      src={imageFile}
                      alt="offer"
                    />
                  </div>
                </div>
              )}
            </SwiperSlide>
          );
        })}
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

export default TrendingOffers;
