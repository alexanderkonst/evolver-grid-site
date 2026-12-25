import { useTranslation } from "react-i18next";
import MoonNotice from "@/components/game/MoonNotice";

/**
 * The one 404 template (issue #270). No game shell, no rail, no music: App.tsx mounts it
 * outside the shell layout, and PublicProfile hides its shell when it renders this.
 */
const NotFound = () => {
  const { t } = useTranslation();
  return (
    <MoonNotice
      eyebrow="404"
      title={t("notFound.villageTitle")}
      line={t("notFound.line")}
      primary={{ to: "/village", label: t("notFound.village") }}
      secondary={{ to: "/", label: t("notFound.titleScreen") }}
    />
  );
};

export default NotFound;
