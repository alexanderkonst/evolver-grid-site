import { useEffect, useState } from "react";

interface AppleseedRitualLoadingProps {
    onComplete?: () => void;
    minDuration?: number; // minimum display time in ms
    /** Optional line telling the visitor how long the wait usually is. */
    waitHint?: string;
    /**
     * Optional waiting lines in order (reading your answers → finding the pattern → writing your
     * talent). The line shown follows the time elapsed, so the visitor sees the wait progress.
     */
    stageLines?: string[];
    /**
     * #605 A5: lines that prepare the ground, shown one at a time inside the wait (breath, what you
     * will see, the 1–10 with body cues, what we are looking for). The last one stays.
     *
     * #631 fix 8: when these are given they are the ONE line of the wait. The rotating phase text
     * and the stage lines (the parallel chatter) are not drawn; the footer hint stays.
     */
    prepareLines?: string[];
}

/** Seconds into the wait at which each stage line takes over (the real wait is usually about 30 seconds, measured 28 s on 2026-11-27). */
export const STAGE_STARTS_S = [0, 8, 18];

/** The index of the stage line for this many elapsed seconds, clamped to `count` lines. */
export const stageIndexAt = (elapsedS: number, count: number): number => {
    let index = 0;
    STAGE_STARTS_S.forEach((start, i) => {
        if (elapsedS >= start) index = i;
    });
    return Math.min(index, Math.max(count - 1, 0));
};

/** Seconds into the wait at which each prepare line takes over (the third is the longest to read). */
export const PREPARE_STARTS_S = [0, 4, 8, 16];

/** The index of the prepare line for this many elapsed seconds, clamped to `count` lines. */
export const prepareIndexAt = (elapsedS: number, count: number): number => {
    let index = 0;
    PREPARE_STARTS_S.forEach((start, i) => {
        if (elapsedS >= start) index = i;
    });
    return Math.min(index, Math.max(count - 1, 0));
};

const PHASES = [
    "Tuning into your frequency...",
    "Amplifying your signal...",
    "Crystallizing your essence...",
    "Your genius is emerging..."
];

const AppleseedRitualLoading = ({
    onComplete,
    minDuration = 4000,
    waitHint,
    stageLines,
    prepareLines,
}: AppleseedRitualLoadingProps) => {
    const [phaseIndex, setPhaseIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const [elapsedS, setElapsedS] = useState(0);

    // Elapsed time drives the stage line; it runs only when there are lines to show.
    const lines = stageLines ?? [];
    const hasStages = lines.length > 0;
    const prepare = prepareLines ?? [];
    const hasPrepare = prepare.length > 0;
    // One line at a time: with the prepare lines, nothing else talks (#631 fix 8).
    const chatter = !hasPrepare;
    useEffect(() => {
        if (!hasStages && !hasPrepare) return;
        const startedAt = Date.now();
        const id = setInterval(() => setElapsedS((Date.now() - startedAt) / 1000), 1000);
        return () => clearInterval(id);
    }, [hasStages, hasPrepare]);

    useEffect(() => {
        const phaseInterval = setInterval(() => {
            setPhaseIndex(prev => (prev + 1) % PHASES.length);
        }, minDuration / PHASES.length);

        // The real wait is usually 2–4 min, so the bar must not sit full after 4s
        // (it read as frozen). It eases toward 95% and keeps moving.
        const progressInterval = setInterval(() => {
            setProgress(prev => prev + (95 - prev) * 0.04);
        }, 500);

        const completeTimeout = setTimeout(() => {
            if (onComplete) onComplete();
        }, minDuration);

        return () => {
            clearInterval(phaseInterval);
            clearInterval(progressInterval);
            clearTimeout(completeTimeout);
        };
    }, [minDuration, onComplete]);

    return (
        <>
            {/* Day 47 late pass (Sasha): own fixed dark bg removed. The
                loader now sits directly on GameShellV2's ambient Panel 3 —
                same light treatment as the rest of the journey. */}

            <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
                {/* Sacred Geometry Animation — Day 48 iter 7 (Sasha):
                    violet (#8460ea) + periwinkle (#a4a3d0) + dusty blue
                    (#6894d0) migrated to the signature antique-gold
                    palette. Ring intensities preserved relatively. */}
                <div className="relative w-32 h-32 mb-8">
                    {/* Outer ring */}
                    <div className="absolute inset-0 border-2 rounded-full animate-spin"
                        style={{ animationDuration: '8s', borderColor: 'rgba(26,30,58,0.18)' }} />

                    {/* Middle ring */}
                    <div className="absolute inset-4 border-2 border-[#a06d08]/45 rounded-full animate-spin" style={{ animationDuration: '6s', animationDirection: 'reverse' }} />

                    {/* Inner ring */}
                    <div className="absolute inset-8 border-2 border-[#7a5108]/60 rounded-full animate-spin" style={{ animationDuration: '4s' }} />

                    {/* Center glow with dodecahedron */}
                    <div className="absolute inset-10 bg-gradient-to-br from-[#f4d472]/30 to-[#a06d08]/25 backdrop-blur-sm rounded-full animate-pulse flex items-center justify-center">
                        <img
                            src="/dodecahedron.png"
                            alt=""
                            aria-hidden="true"
                            className="w-12 h-12 object-contain"
                        />
                    </div>

                    {/* Floating particles */}
                    {[...Array(6)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-2 h-2 bg-[#a06d08]/55 rounded-full animate-ping"
                            style={{
                                top: `${20 + Math.sin(i * 60 * Math.PI / 180) * 40}%`,
                                left: `${50 + Math.cos(i * 60 * Math.PI / 180) * 40}%`,
                                animationDelay: `${i * 0.3}s`,
                                animationDuration: '2s'
                            }}
                        />
                    ))}
                </div>

                {/* Phase text — dark navy for light Panel 3. Not drawn when the prepare lines speak (#631 fix 8). */}
                {chatter ? (
                    <div className="h-8 mb-4">
                        <p
                            className="text-lg animate-pulse transition-all duration-500"
                            style={{
                                color: "var(--skin-text-primary, #0a1628)",
                                textShadow: "var(--skin-text-halo-subtle, 0 0 18px rgba(255,255,255,0.6), 0 1px 2px rgba(255,255,255,0.75))",
                            }}
                        >
                            {PHASES[phaseIndex]}
                        </p>
                    </div>
                ) : null}

                {/* Progress bar — glass treatment. Gold gradient in
                    place of the prior violet/blue. */}
                <div className="w-64 h-1.5 liquid-glass rounded-full overflow-hidden">
                    <div
                        className="h-full transition-all duration-100 ease-out rounded-full"
                        style={{
                            width: `${progress}%`,
                            backgroundImage:
                                "linear-gradient(90deg, rgba(160,109,8,0.80) 0%, rgba(212,175,55,0.65) 100%)",
                        }}
                    />
                </div>

                {/* Decorative text: the stage line. Not drawn when the prepare lines speak (#631 fix 8). */}
                {chatter ? (
                    <p
                        className="mt-8 text-sm"
                        aria-live="polite"
                        style={{
                            color: "var(--skin-text-muted, rgba(26,30,58,0.7))",
                            textShadow: "var(--skin-text-halo-soft, 0 1px 2px rgba(255,255,255,0.6))",
                        }}
                    >
                        {hasStages ? lines[stageIndexAt(elapsedS, lines.length)] : "Your Top Talent is being articulated..."}
                    </p>
                ) : null}
                {/* #605 A5: the ground is prepared inside the wait, one line at a time. The key
                    restarts the fade for each line; reduced motion swaps the line with no fade. */}
                {hasPrepare ? (
                    <div className="mt-8 w-full max-w-md min-h-[6.5rem] flex items-start justify-center">
                        <p
                            key={prepareIndexAt(elapsedS, prepare.length)}
                            data-testid="reveal-prepare-line"
                            aria-live="polite"
                            className="text-center text-xl sm:text-2xl leading-snug motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontStyle: "italic",
                                fontWeight: 600,
                                color: "var(--skin-text-primary, #0a1628)",
                                textShadow: "var(--skin-text-halo-subtle, 0 0 18px rgba(255,255,255,0.6), 0 1px 2px rgba(255,255,255,0.75))",
                            }}
                        >
                            {prepare[prepareIndexAt(elapsedS, prepare.length)]}
                        </p>
                    </div>
                ) : null}
                {waitHint ? (
                    <p
                        className="mt-2 text-xs"
                        style={{
                            color: "var(--skin-text-muted, rgba(26,30,58,0.7))",
                            textShadow: "var(--skin-text-halo-soft, 0 1px 2px rgba(255,255,255,0.6))",
                        }}
                    >
                        {waitHint}
                    </p>
                ) : null}
            </div>
        </>
    );
};

export default AppleseedRitualLoading;
