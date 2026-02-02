import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function GoBack() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="w-full h-[calc(100vh-64px)] flex items-center justify-center">
      <button
        onClick={() => navigate("/")}
        className="px-4 py-2 border border-gray-600 text-gray-600 rounded hover:bg-black hover:text-white transition-all"
      >{t("goBack")}</button>
    </div>
  );
}

export default GoBack;
