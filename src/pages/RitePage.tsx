import { Navigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LevelRite } from "@/components/game/LevelRite";
import { isRiteId } from "@/data/initiationRites";
import { toLineLang } from "@/lib/uniquenessLine";

const RitePage = () => {
  const { i18n } = useTranslation();
  const { level } = useParams();
  if (!isRiteId(level)) return <Navigate to="/path" replace />;
  return <LevelRite key={level} levelId={level} lang={toLineLang(i18n.resolvedLanguage)} />;
};

export default RitePage;
