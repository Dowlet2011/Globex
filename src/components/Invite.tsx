import { Link } from "react-router-dom";
import { xIcon } from "../assets/images";
import { useState } from "react";
import { useTranslation } from "react-i18next";

function Invite() {
  const [open, setOpen] = useState(true);
  const { t } = useTranslation();
  return (
    <div
      className={
        "w-full text-custom-gray-200 flex items-center justify-center relative my-1 font-serif " +
        (open ? "" : "hidden")
      }
    >
      {t("Invite Friends and get 50% off on your next purchase")}
      <Link className="text-blue-600 ms-4" to="/goBack">
        {t("inviteNow")}
      </Link>
      <img
        src={xIcon}
        className="absolute w-7 h-7 right-10 top-0 "
        onClick={() => setOpen(!open)}
      />
    </div>
  );
}

export default Invite;
