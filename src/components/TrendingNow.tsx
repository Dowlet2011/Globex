import { Link } from "react-router-dom";
import products from "../data/product.json";
import { productImages } from "../assets/images";
import { BiStar } from "react-icons/bi";

import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

function TrendingNow() {
  return (
    <>
      <div className="px-10 mb-8">
        <Link
          to={"/goBack"}
          className="text-[32px] font-serif font-[550] text-custom-gray-200"
        >
          Trending Now
        </Link>
      </div>

      <Swiper
        loop={true}
        slidesPerView={4}
        spaceBetween={40}
        modules={[Autoplay]}
        autoplay={{ delay: 3000 }}
      >
        {products.map((product, key) => {
          const image = (productImages as any)[product.image];

          return (
            <SwiperSlide key={key} className="pb-4">
              <div className="flex flex-col cursor-pointer shadow-lg overflow-hidden rounded-t-xl">
                <img
                  className="w-full h-full hover:scale-105 transition-all duration-500"
                  src={image}
                  alt={product.name}
                />

                <div className="p-2">
                  <h3 className="text-[15px] font-serif font-bold text-custom-gray-200">
                    {product.name}
                  </h3>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">
                      {product.brand}
                    </span>
                    <div className="flex items-center gap-0.5 bg-gray-50 px-1 rounded">
                      <span className="text-[11px] text-gray-500">
                        {product.rating}
                      </span>
                      <BiStar className="text-gray-400" />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="font-bold text-custom-gray-200 text-sm">
                      Rs. {product.price}
                    </span>
                    <span className="text-gray-400 line-through text-[11px]">
                      Rs. 1000
                    </span>
                    <span className="text-green-600 text-[11px] font-semibold">
                      (30% off)
                    </span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </>
  );
}

export default TrendingNow;
