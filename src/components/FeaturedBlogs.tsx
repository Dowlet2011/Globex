import { Link } from "react-router-dom";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import FeaturedBlogsCards from "./FeaturedBlogsCards";

function FeaturedBlogs() {
  return (
    <div className="my-12 px-10">
      <Link
        to={"/goBack"}
        className="text-[32px] font-serif font-[550] text-custom-gray-200 mb-10 block"
      >
        Featured Blogs
      </Link>
      <Swiper
        loop={true}
        slidesPerView={2}
        spaceBetween={40}
        modules={[Autoplay]}
        autoplay={{ delay: 5000 }}
      >
        <SwiperSlide className="pb-4">
          <FeaturedBlogsCards />
        </SwiperSlide>
        <SwiperSlide className="pb-4">
          <FeaturedBlogsCards />
        </SwiperSlide>
        <SwiperSlide className="pb-4">
          <FeaturedBlogsCards />
        </SwiperSlide>
        <SwiperSlide className="pb-4">
          <FeaturedBlogsCards />
        </SwiperSlide>
        <SwiperSlide className="pb-4">
          <FeaturedBlogsCards />
        </SwiperSlide>
      </Swiper>
      <div className="w-full flex items-center justify-center mt-5">
        <Link
          className="font-serif text-custom-gray-200 border-2 border-custom-gray-200 rounded-lg py-1 px-6"
          to={"/goBack"}
        >
          View all
        </Link>
      </div>
    </div>
  );
}

export default FeaturedBlogs;
