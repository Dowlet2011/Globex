import { Link, useNavigate } from "react-router-dom";
import { logo } from "../../assets/images";
import { useTranslation } from "react-i18next";

function Navbar() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <div className="flex">
      <img
        className="w-14.25 h-12 me-10"
        src={logo}
        onClick={() => navigate("/")}
      />
      <div className="flex items-center justify-center gap-8 text-gray-500 ms-10 whitespace-nowrap">
        <Link
          to={"/goBack"}
          className="text-[18px] text-custom-gray-200 font-serif"
        >
          {t("men")}
        </Link>
        <Link
          to={"/goBack"}
          className="text-[18px] text-custom-gray-200 font-serif"
        >
          {t("women")}
        </Link>
        <Link
          to={"/goBack"}
          className="text-[18px] text-custom-gray-200 font-serif"
        >
          {t("kids")}
        </Link>
        <Link
          to={"/goBack"}
          className="text-[18px] text-custom-gray-200 font-serif"
        >
          {t("shop")}
        </Link>
        <Link
          to={"/goBack"}
          className="text-[18px] text-custom-gray-200 font-serif"
        >
          {t("contactUs")}
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
