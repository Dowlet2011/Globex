import { Link } from "react-router-dom";
import {
  shopByCategories1,
  shopByCategories2,
  shopByCategories3,
  shopByCategories4,
  shopByCategories5,
  shopByCategories6,
} from "../assets/images";

function ShopByCategories() {
  return (
    <div className="my-12 px-10">
      <Link
        to={"/goBack"}
        className="text-[32px] font-serif font-[550] text-custom-gray-200 mb-8 block"
      >
        Shop by Categories
      </Link>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-1">
          <img src={shopByCategories1} alt="" />
        </div>
        <div className="col-span-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-1 h-75">
              <img className="h-full mb-4" src={shopByCategories2} alt="" />
              <img className="h-full" src={shopByCategories4} alt="" />
            </div>
            <div className="col-span-1">
              <div className="col-span-1 h-75 mb-4">
                <img className="h-full w-full" src={shopByCategories3} alt="" />
              </div>
              <div className="col-span-1 grid grid-cols-2 gap-4">
                <div className="col-span-1">
                  <img
                    className="h-full w-full"
                    src={shopByCategories5}
                    alt=""
                  />
                </div>
                <div className="col-span-1">
                  <img
                    className="h-full w-full"
                    src={shopByCategories6}
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShopByCategories;
