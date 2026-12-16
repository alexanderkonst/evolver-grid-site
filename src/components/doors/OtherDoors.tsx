import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { DOORS, type DoorId } from "@/data/doors";
import "./OtherDoors.css";

/**
 * OtherDoors: the quiet links between the six entry doors (issue #699).
 *
 * Sasha's rule: a visitor sees the project through the prism of the door they came in by.
 * Links to the other doors exist, but never confuse: mid-page or near the end, never in the
 * hero or the top nav, small text, no CTA, the current door left out. Whoever is meant to find
 * it, finds it.
 *
 * Skin-neutral: colour is inherited from the page (`currentColor`), so it reads on the dark
 * doors and on the cream one.
 */
export default function OtherDoors({ current }: { current: DoorId }) {
  const { t } = useTranslation();
  const doors = DOORS.filter((d) => d.id !== current);

  return (
    <nav className="other-doors" aria-labelledby="other-doors-h" data-testid="other-doors">
      <p id="other-doors-h" className="other-doors__h">
        {t("otherDoors.heading", { defaultValue: "Other doors" })}
      </p>
      <ul className="other-doors__list">
        {doors.map((d) => (
          <li key={d.id}>
            <Link className="other-doors__a" to={d.href}>
              <span className="other-doors__name">{t(`otherDoors.${d.id}.name`, { defaultValue: d.name })}</span>
              <span className="other-doors__line">{t(`otherDoors.${d.id}.line`, { defaultValue: d.line })}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
