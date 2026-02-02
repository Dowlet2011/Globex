import { useNavigate } from "react-router-dom";
import { cart, heart, profileImage, search } from "../../assets/images";
import i18n from "../../i18n";
import { useState } from "react";
import { MdLanguage } from "react-icons/md";
import { useTranslation } from "react-i18next";

function RightBar() {
  const navigate = useNavigate();
  const [openCart, setOpenCart] = useState<boolean>(false);
  const [openLiked, setOpenLiked] = useState<boolean>(false);
  const [openLang, setOpenLang] = useState<boolean>(false);
  const switchLang = (lang: string) => {
    console.log("uytgedi");
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-end">
      <div className="flex items-center justify-center w-128.5 bg-gray-200 rounded-md pr-4">
        <input
          className="w-full py-2 px-3 outline-none rounded font-serif"
          type="text"
          placeholder={t("searchHere")}
        />
        <img
          onClick={() => navigate("/goBack")}
          className="w-6 h-6"
          src={search}
        />
      </div>
      <div
        className="relative"
        onPointerEnter={() => setOpenLang(true)}
        onPointerLeave={() => setOpenLang(false)}
      >
        <MdLanguage
          onClick={() => navigate("/goBack")}
          className="w-7.25 h-7.25 ms-4 cursor-pointer"
        />
        <div
          className={
            "absolute flex-col gap-4 top-9 left-4 mt-2 w-50 h-50 bg-white transition-all duration-200 origin-top transform text-custom-gray-200 font-serif flex items-center justify-center text-center " +
            (openLang
              ? "scale-y-100 opacity-100 visible"
              : "scale-y-0 opacity-0 invisible")
          }
        >
          <button onClick={() => switchLang("tm")}>Tm</button>
          <div className="h-[0.1px] bg-black w-full" />
          <button onClick={() => switchLang("en")}>En</button>
          <div className="h-[0.1px] bg-black w-full" />
          <button onClick={() => switchLang("ru")}>Ru</button>
        </div>
      </div>
      <div
        className="relative"
        onPointerEnter={() => setOpenLiked(true)}
        onPointerLeave={() => setOpenLiked(false)}
      >
        <img
          onClick={() => navigate("/goBack")}
          src={heart}
          className="w-7.25 h-7.25 ms-4 cursor-pointer"
        />
        <div
          className={
            "absolute top-9 left-4 mt-2 w-50 h-50 bg-white transition-all duration-200 origin-top transform text-custom-gray-200 font-serif flex items-center justify-center text-center " +
            (openLiked
              ? "scale-y-100 opacity-100 visible"
              : "scale-y-0 opacity-0 invisible")
          }
        >
          You didn't like any Products...
        </div>
      </div>
      <div
        className="relative"
        onPointerEnter={() => setOpenCart(true)}
        onPointerLeave={() => setOpenCart(false)}
      >
        <img
          onClick={() => navigate("/goBack")}
          src={cart}
          className="w-7.25 h-7.25 ms-4 cursor-pointer"
        />
        <div
          className={
            "absolute top-9 left-4 mt-2 w-50 h-50 bg-white transition-all duration-200 origin-top transform text-custom-gray-200 font-serif flex items-center text-center justify-center " +
            (openCart
              ? "scale-y-100 opacity-100 visible"
              : "scale-y-0 opacity-0 invisible")
          }
        >
          Your Card is Empty...
        </div>
      </div>

      <div
        onClick={() => navigate("/goBack")}
        className="flex items-center justiyf-center gap-3 ms-5 hover:cursor-pointer"
      >
        <img src={profileImage} className="w-9.75 h-9.75" />
        <button className="text-[18px] text-custom-gray-100 whitespace-nowrap font-serif">
          Anne Doe
        </button>
      </div>
    </div>
  );
}

export default RightBar;
