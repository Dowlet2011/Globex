import { useNavigate } from "react-router-dom";
import { arrowRight2, featuredBlogs1 } from "../assets/images";

function FeaturedBlogsCards() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-row items-start p-8">
      <div className="w-1/2">
        <img src={featuredBlogs1} alt="" className="w-full h-full" />
      </div>
      <div className="w-1/2 font-serif ms-5">
        <p className="text-gray-400 mb-4">Blog</p>
        <h1 className="text-4xl text-black mb-6">
          Discover new way to decorate your home .
        </h1>
        <p className="text-black mb-6">
          Lorem ipsum dolor sit amet, aliqua consectetur adipiscing elit ut ...
        </p>
        <hr className="w-15 border-gray-300 mb-6" />
        <div className="flex justify-between items-center">
          <span className="text-black">By Souha . H</span>
          <img onClick={() => navigate("/goBack")} src={arrowRight2} alt="" />
        </div>
      </div>
    </div>
  );
}

export default FeaturedBlogsCards;
