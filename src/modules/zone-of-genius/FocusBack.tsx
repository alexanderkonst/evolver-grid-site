/**
 * FocusBack (#605 A3): the one quiet way out while the Top Talent offering and reveal are in
 * focus mode. The shell nav, counters and chat launcher are hidden; this is what is left.
 */
import { useTranslation } from "react-i18next";

type Props = {
    onBack: () => void;
    className?: string;
};

const FocusBack = ({ onBack, className }: Props) => {
    const { t } = useTranslation();
    return (
    <div className={className}>
        <button
            type="button"
            onClick={onBack}
            data-testid="focus-back"
            className="inline-flex items-center min-h-11 px-2 -ml-2 text-sm transition-opacity duration-200 hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
                fontFamily: "'Source Serif 4', Georgia, serif",
                color: "var(--skin-text-muted, rgba(26,30,58,0.78))",
                opacity: 0.85,
            }}
        >
            <span aria-hidden="true">←&nbsp;</span>
            {t("topTalentReveal.back")}
        </button>
    </div>
    );
};

export default FocusBack;
