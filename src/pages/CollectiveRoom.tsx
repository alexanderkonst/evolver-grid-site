import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ModulePageHeader } from "@/components/game/VillagePlaceHeader";
import { Button } from "@/components/ui/button";

const collectivesSeed = [
  { members: ["maya", "leo"], build: "guide" },
];

export default function CollectiveRoom() {
  const { t } = useTranslation();
  const [collective] = collectivesSeed;

  return (
    <main className="mx-auto max-w-2xl px-5 py-8 text-foreground">
      <ModulePageHeader title={t("collectiveRoom.title")} line={t("collectiveRoom.line")} />
      {collective ? (
        <article className="space-y-5 rounded-2xl border bg-card p-5 text-card-foreground sm:p-8">
          <p className="text-sm text-muted-foreground">{t("collectiveRoom.example")}</p>
          <section>
            <h2 className="text-lg font-semibold">{t("collectiveRoom.members")}</h2>
            <ul className="mt-2 space-y-2">
              {collective.members.map((id) => (
                <li key={id}>
                  <strong>{t(`collectiveRoom.${id}.name`)}</strong> — {t(`collectiveRoom.${id}.part`)}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-lg font-semibold">{t("collectiveRoom.build")}</h2>
            <p>{t(`collectiveRoom.${collective.build}`)}</p>
          </section>
          <section>
            <h2 className="text-lg font-semibold">{t("collectiveRoom.chat")}</h2>
            <Link className="inline-block py-2 underline underline-offset-4" to="/village/forum">
              {t("collectiveRoom.forum")}
            </Link>
          </section>
        </article>
      ) : (
        <div className="space-y-4">
          <p>{t("collectiveRoom.empty")}</p>
          <Button asChild>
            <Link to="/game/collaborate/matches">{t("collectiveRoom.find")}</Link>
          </Button>
        </div>
      )}
    </main>
  );
}
