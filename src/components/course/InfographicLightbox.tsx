/**
 * InfographicLightbox — one infographic of a course episode, shown as a card that opens the image full screen.
 *
 * The card carries only the episode title and its subtitle (the promise), never the image.
 * The overlay closes on ANY action: a click or tap anywhere (the image included), any key, scroll, wheel,
 * a swipe. Focus goes back to the card, and the page behind does not scroll while it is open.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Maximize2, X } from "lucide-react";
import { BODY_STYLE, TITLE_STYLE } from "@/pages/Library";

const CARD_STYLE: React.CSSProperties = {
    boxShadow: "0 8px 24px -12px rgba(10, 22, 40, 0.18), 0 0 0 1px rgba(212, 175, 55, 0.22)",
};

/** A finger that moves farther than this (px) is a swipe, not a tap. */
const SWIPE_PX = 10;

const MODIFIER_KEYS = new Set(["Shift", "Control", "Alt", "Meta", "AltGraph", "CapsLock", "Fn", "OS"]);

interface Props {
    src: string;
    title: string;
    /** Subtitle line (the episode promise, or the course tagline). Empty: the card shows the title only. */
    subtitle?: string;
    /** Position when the episode has several infographics, shown as "· 1/2". */
    position?: { index: number; total: number };
    /** Accessible name of the dialog and the image alt. Default: the title. */
    heading?: string;
    /** data-testid of the card. Default "infographic-card". */
    testId?: string;
    /** Text on the card instead of the title and subtitle (a page that already shows the title above it). The dialog name stays the title. */
    cardLabel?: string;
}

const InfographicLightbox = ({ src, title, subtitle, position, heading, testId = "infographic-card", cardLabel }: Props) => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const cardRef = useRef<HTMLButtonElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    const close = useCallback(() => {
        setOpen(false);
        // The overlay unmounts after this tick; the card is outside it, so focus it right away.
        cardRef.current?.focus();
    }, []);

    useEffect(() => {
        if (!open) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        overlayRef.current?.focus();

        let touchStart: { x: number; y: number } | null = null;
        const onKeyDown = (event: KeyboardEvent) => {
            // Holding the key that opened the overlay repeats keydown; a lone modifier is not an action.
            if (event.repeat || MODIFIER_KEYS.has(event.key)) return;
            event.preventDefault();
            close();
        };
        const onTouchStart = (event: TouchEvent) => {
            const touch = event.touches[0];
            touchStart = touch ? { x: touch.clientX, y: touch.clientY } : null;
        };
        const onTouchMove = (event: TouchEvent) => {
            const touch = event.touches[0];
            if (!touch || !touchStart) return;
            if (Math.hypot(touch.clientX - touchStart.x, touch.clientY - touchStart.y) > SWIPE_PX) close();
        };

        document.addEventListener("keydown", onKeyDown);
        window.addEventListener("wheel", close, { passive: true });
        window.addEventListener("scroll", close, { passive: true });
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: true });
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("wheel", close);
            window.removeEventListener("scroll", close);
            window.removeEventListener("touchstart", onTouchStart);
            window.removeEventListener("touchmove", onTouchMove);
        };
    }, [open, close]);

    const subtitleLine = [cardLabel ? undefined : subtitle, position && position.total > 1 ? `${position.index + 1}/${position.total}` : ""]
        .filter(Boolean)
        .join(" · ");

    return (
        <>
            <button
                ref={cardRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-haspopup="dialog"
                aria-label={t("course.infographicOpen", { title })}
                data-testid={testId}
                className="infographic-card group flex w-full min-h-[44px] items-center justify-between gap-4 rounded-2xl p-4 sm:p-5 text-left cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:bg-[rgba(212,175,55,0.1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(160,109,8,0.9)]"
                style={CARD_STYLE}
            >
                <span className="min-w-0">
                    <span className="block text-lg sm:text-xl font-semibold leading-snug" style={TITLE_STYLE}>
                        {cardLabel ?? title}
                    </span>
                    {subtitleLine && (
                        <span className="mt-0.5 block text-sm sm:text-base leading-snug" style={BODY_STYLE}>
                            {subtitleLine}
                        </span>
                    )}
                </span>
                <span
                    className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full ring-1 ring-[rgba(212,175,55,0.45)] bg-[rgba(212,175,55,0.12)] transition-colors group-hover:bg-[rgba(212,175,55,0.24)]"
                    style={{ color: "var(--skin-text-primary, #0a1628)" }}
                    aria-hidden="true"
                >
                    <Maximize2 className="h-5 w-5" />
                </span>
            </button>

            {open &&
                createPortal(
                    <div
                        ref={overlayRef}
                        role="dialog"
                        aria-modal="true"
                        aria-label={heading ?? title}
                        tabIndex={-1}
                        data-testid="infographic-overlay"
                        onClick={close}
                        className="infographic-overlay fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 cursor-zoom-out outline-none"
                        style={{ background: "rgba(5, 8, 16, 0.92)", touchAction: "none", overscrollBehavior: "contain" }}
                    >
                        <img
                            src={src}
                            alt={heading ?? t("course.infographicAlt", { title })}
                            className="infographic-overlay-img max-h-full max-w-full object-contain"
                            draggable={false}
                        />
                        <X
                            className="pointer-events-none absolute right-4 top-4 h-6 w-6 text-white/70"
                            aria-hidden="true"
                        />
                    </div>,
                    document.body,
                )}
        </>
    );
};

export default InfographicLightbox;
