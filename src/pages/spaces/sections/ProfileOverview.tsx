import { Fragment, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import GameShellV2 from "@/components/game/GameShellV2";
import { PlaceState, PlaceStateTag } from "@/components/game/PlaceState";
import SinceYouWereHere from "@/components/game/SinceYouWereHere";
import ProfileClock from "@/components/game/ProfileClock";
import SoulDodecahedron from "@/components/SoulDodecahedron";
import ProfilePictureUpload from "@/components/profile/ProfilePictureUpload";
import { useCharacterSheet } from "@/hooks/useCharacterSheet";
import { usePlayerMetricHistory } from "@/hooks/usePlayerMetricHistory";
import MetricHistory from "@/components/game/MetricHistory";
import { useModuleChoices } from "@/hooks/useModuleChoice";
import { useSinceYouWereHere } from "@/hooks/useSinceYouWereHere";
import { useSoulColors } from "@/hooks/useSoulColors";
import { choiceDate } from "@/data/journeyChoices";
import { useLocalizedDomains } from "@/modules/quality-of-life-map/qolConfig";
import type { JourneyItemId } from "@/data/journeySequence";
import {
    badgeResult,
    houseBadges,
    houseRooms,
    lockedRoomFold,
    nextHouseRoom,
    type HouseRoom,
    type HouseRoomId,
} from "@/lib/houseRooms";
import { placeSaveFromSheet } from "@/lib/placeState";
import { buildHouseStats, useHouseStatsData } from "@/lib/houseStats";
import { useStreakActs } from "@/hooks/useStreakActs";
import { getVillagePlace } from "@/data/villagePlaces";
import { placeTagline, tr } from "@/lib/villageCopy";
import { displayName } from "@/lib/displayName";
import { Skeleton } from "@/components/ui/skeleton";
import "./CharacterSheet.css";

/**
 * Character Sheet — "Home" at night, the save file made visible
 * (docs/02-strategy/game_of_being_you.md §13, 13.2, §14.7, §14.12). Route:
 * /game/me/overview (and the Profile space). WP-8.
 *
 * ONE sheet (§14.7 q3): the crystal in your soul colors with your real photo at its heart
 * (q1), then the rooms in Journey order (q2): top talent, mission, soul colors, private level,
 * assets, your offer, victories. Each room unfolds in place and has one button to its module.
 * A room that is not open yet is faded with its «Opens when… Inside: …» line and the next
 * room glows (q6, §14.3); there is no separate empty state. The victories room is the badge
 * shelf (q4, §14.12): one badge per Journey step, carrying its result and the decision.
 *
 * Reads only: every module already writes its data (see useCharacterSheet). The room list,
 * states and badges are `src/lib/houseRooms.ts`. Colors and the scene follow the skin through
 * tokens (q8, principle 8); Lunar paints earned rooms and badges with the soul colors.
 *
 * STATS (A5, issue #357; Sasha 2026-11-21): QoL, U (uniqueness resonance) and $ (income) cards
 * above the rooms, each only when the player has a value (`src/lib/houseStats.ts`). This overrides
 * q4's «ratings never shown» for the owner's own House only.
 *
 * PRIVACY (q5): the private level and the stats cards show only here, to their owner. Choices and
 * asset details never leave this screen. Keep all of it off every public profile, share card,
 * matchmaking and marketplace surface (§13.2).
 */

// Same families as GameTitle's FONTS_HREF. Keep the two in sync.
const FONTS_HREF =
    "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=IBM+Plex+Mono:wght@300;400&display=swap";

const SCENE_SRC = "/game/village/house.webp";

const STEP_KEYS: Record<JourneyItemId, string> = {
    "find-top-talent": "findTopTalent",
    "take-playbook": "takePlaybook",
    "see-path": "seePath",
    "see-dashboard": "seeDashboard",
    "map-assets": "mapAssets",
    "assess-qol": "assessQol",
    "build-business": "buildBusiness",
    "discover-mission": "discoverMission",
};

type Sheet = ReturnType<typeof useCharacterSheet>;

const HouseSheet = ({ sheet }: { sheet: Sheet }) => {
    const { t } = useTranslation();
    const homePlace = getVillagePlace("house");
    const domains = useLocalizedDomains();
    // WP-19: the decision each badge carries. Private to the player; absent for a guest.
    const decisions = useModuleChoices();
    // Until Spectrum Reading exists the colors are the top-talent archetype's (§14.7 q7).
    const soul = useSoulColors(sheet.soulColors, sheet.topTalent);

    const save = useMemo(
        () => placeSaveFromSheet({ chain: sheet.chain, offerSaved: sheet.offerSaved }),
        [sheet.chain, sheet.offerSaved],
    );
    const rooms = useMemo(() => houseRooms(save, t), [save, t]);
    // WP6 (#451): what opened since the last visit, and the glint it writes on the instrument.
    const sinceChanges = useSinceYouWereHere(sheet.userId, save);
    // #375: one locked block (the next one) and one quiet line for the rest.
    const lockedFold = useMemo(() => lockedRoomFold(rooms), [rooms]);
    const badges = useMemo(() => houseBadges(save, t), [save, t]);

    // The next room starts open, and the shelf: the two things a returning player looks for.
    const [open, setOpen] = useState<Set<HouseRoomId>>(() => {
        const next = nextHouseRoom(rooms);
        return new Set<HouseRoomId>(next ? ["victories", next.id] : ["victories"]);
    });
    const toggle = (id: HouseRoomId) =>
        setOpen((s) => {
            const next = new Set(s);
            if (!next.delete(id)) next.add(id);
            return next;
        });

    const metricHistory = usePlayerMetricHistory();
    // A5: the stats cards, owner-only. A card exists only when its value does; none = no block.
    const statsData = useHouseStatsData(sheet.userId, sheet.profileId);
    const levelSeries = metricHistory.series.level;
    const stats = useMemo(
        () =>
            statsData
                ? buildHouseStats({
                      qolLevel: sheet.qol?.level ?? null,
                      qolPrevious: sheet.qol && levelSeries.length > 1
                          ? { value: levelSeries[1].value, at: levelSeries[1].measuredAt }
                          : null,
                      resonance: statsData.resonance,
                      income: statsData.income,
                      circlesCameToYours: statsData.circles.cameToYours,
                      circlesYouCameTo: statsData.circles.youCameTo,
                  })
                : [],
        [statsData, sheet.qol, levelSeries],
    );
    // A13: the forgiving streak, owner-only, only once the player has a first named act.
    const streakActs = useStreakActs();
    const streak = streakActs.available && streakActs.streak.status !== "none" ? streakActs.streak : null;
    // W2: the one player name (rail, Home, Reception, card). No name yet = no name line.
    const playerName = displayName({ signedIn: !!sheet.userId, firstName: sheet.firstName });
    const name = playerName ?? t("characterSheet.playerFallback");
    const domainName = (id: string) => domains.find((d) => d.id === id)?.name ?? id;
    // Silver in Lunar until earned (`--soul-*` on <html>), the skin accent elsewhere.
    const crystalColors = soul.colors ?? [
        "var(--soul-1, var(--cs-accent))",
        "var(--soul-2, var(--cs-accent))",
        "var(--soul-3, var(--cs-accent))",
    ];
    const accent = (i: number): CSSProperties | undefined =>
        soul.colors ? ({ "--slot-accent": soul.colors[i % soul.colors.length] } as CSSProperties) : undefined;

    const label = (room: HouseRoom): string => {
        switch (room.id) {
            case "talent":
                return t("characterSheet.character.talentLabel");
            case "mission":
                return t("characterSheet.character.missionLabel");
            case "colors":
                return t("characterSheet.rooms.colors.title");
            case "level":
                return t("characterSheet.level.title");
            case "assets":
                return t("characterSheet.inventory.title");
            case "offer":
                return t("characterSheet.rooms.offer.title");
            case "victories":
                return t("characterSheet.victories.title");
        }
    };

    /** What the room says at a glance, in its own words. */
    const summary = (room: HouseRoom): ReactNode => {
        const empty = (text: string) => <p className="cs-value cs-value--empty">{text}</p>;
        switch (room.id) {
            case "talent":
                return sheet.topTalent ? <p className="cs-value">{sheet.topTalent}</p> : empty(t("characterSheet.character.talentEmpty"));
            case "mission":
                return sheet.missionTitle ? <p className="cs-value">{sheet.missionTitle}</p> : empty(t("characterSheet.character.missionEmpty"));
            case "level":
                return sheet.qol ? (
                    <p className="cs-value cs-value--level">
                        {sheet.qol.level} <span>/ 10</span>
                    </p>
                ) : (
                    empty(t("characterSheet.level.empty"))
                );
            case "assets":
                return sheet.assets.count > 0
                    ? <p className="cs-value">{t("characterSheet.inventory.summary", { total: sheet.assets.count })}</p>
                    : empty(t("characterSheet.inventory.empty"));
            case "offer":
                return room.state === "done"
                    ? <p className="cs-value">{t("characterSheet.rooms.offer.saved")}</p>
                    : empty(t("characterSheet.rooms.offer.empty"));
            default:
                return null;
        }
    };

    /** What unfolds: the detail, then the one button to the module. */
    const detail = (room: HouseRoom): ReactNode => {
        if (room.id === "level") {
            return (
                <>
                    <p className="cs-mono cs-private">{t("characterSheet.level.private")}</p>
                    {sheet.qol && (
                        <>
                            <p className="cs-level__why">
                                {t("characterSheet.level.weakest", { domain: domainName(sheet.qol.weakest) })}
                            </p>
                            <ul className="cs-domains">
                                {sheet.qol.domains.map((d) => (
                                    <li key={d.id} className={d.id === sheet.qol?.weakest ? "is-weakest" : undefined}>
                                        <span>{domainName(d.id)}</span>
                                        <span className="cs-bar" aria-hidden="true">
                                            <i style={{ width: `${d.score * 10}%` }} />
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                    <MetricHistory metric="level" series={metricHistory.series.level} className="cs-level__history" />
                </>
            );
        }
        if (room.id === "assets" && sheet.assets.count > 0) {
            return (
                <ul className="cs-list cs-list--assets">
                    {sheet.assets.top.map((a) => (
                        <li key={a.id}>
                            <div className="cs-item">
                                <span className="cs-item__label cs-item__label--lit">{a.title}</span>
                            </div>
                        </li>
                    ))}
                </ul>
            );
        }
        return null;
    };

    const buttonText = (room: HouseRoom): string => {
        const done = room.state === "done";
        switch (room.id) {
            case "talent":
                return done ? t("characterSheet.rooms.talent.again") : t("characterSheet.character.talentCta");
            case "mission":
                return done ? t("characterSheet.rooms.mission.again") : t("characterSheet.character.missionCta");
            case "level":
                return done ? t("characterSheet.rooms.level.again") : t("characterSheet.level.cta");
            case "assets":
                return done ? t("characterSheet.inventory.open") : t("characterSheet.inventory.cta");
            case "offer":
                return done ? t("characterSheet.rooms.offer.again") : t("characterSheet.rooms.offer.start");
            default:
                return "";
        }
    };

    const renderRoom = (room: HouseRoom, i: number) => {
        const closed = room.state === "closed";
        const panelId = `cs-room-${room.id}`;
        const isOpen = open.has(room.id);

        if (closed) {
            // Folded rooms are named in the one line after the shown locked block.
            if (room !== lockedFold.shown) return null;
            return (
                <Fragment key={room.id}>
                    <PlaceState
                        as="li"
                        state="closed"
                        className="cs-room"
                        tag={false}
                        scene={<p className="cs-mono cs-room__label">{label(room)}</p>}
                    >
                        <p className="cs-room__line">{room.line}</p>
                        <PlaceStateTag state="closed" />
                    </PlaceState>
                    {lockedFold.folded.length > 0 && (
                        <li className="cs-room-fold">
                            <p className="cs-mono">
                                {t("characterSheet.lockedFold", {
                                    rooms: lockedFold.folded.map(label).join(", "),
                                })}
                            </p>
                        </li>
                    )}
                </Fragment>
            );
        }

        return (
            <PlaceState key={room.id} as="li" state={room.state} className="cs-room" style={accent(i)} tag={false}>
                <h2 className="cs-room__h">
                    <button
                        type="button"
                        className="cs-room__toggle"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(room.id)}
                    >
                        <span className="cs-room__top">
                            <span className="cs-mono cs-room__label">{label(room)}</span>
                            <PlaceStateTag state={room.state} />
                            <span className="cs-room__chev" aria-hidden="true">{isOpen ? "–" : "+"}</span>
                        </span>
                        {summary(room)}
                    </button>
                </h2>
                <div id={panelId} className="cs-room__panel" hidden={!isOpen}>
                    {room.id === "victories" ? (
                        renderShelf()
                    ) : (
                        <>
                            {detail(room)}
                            {room.to && (
                                <Link
                                    className="cs-link"
                                    to={room.state === "done" ? room.to.again : room.to.start}
                                >
                                    <span className="cs-cur" aria-hidden="true">▸</span>
                                    {buttonText(room)} →
                                </Link>
                            )}
                        </>
                    )}
                </div>
            </PlaceState>
        );
    };

    /** The badge shelf: one badge per Journey step, earned ones carry the player's own words. */
    const renderShelf = () => {
        const earned = badges.filter((b) => b.state === "done").length;
        return (
            <>
                <p className="cs-sec__note">
                    {earned > 0 ? t("characterSheet.badges.note") : t("characterSheet.victories.empty")}
                </p>
                <ul className="cs-shelf">
                    {badges.map((b, i) => {
                        const result = badgeResult(b.step, sheet);
                        const decision = decisions.available ? decisions.forStep(b.step) : null;
                        const earnedBadge = b.state === "done";
                        return (
                            <PlaceState
                                key={b.step}
                                as="li"
                                state={b.state}
                                className="cs-badge"
                                style={accent(i)}
                                tag={false}
                                line={b.state === "closed" ? b.line : undefined}
                                scene={<span className="cs-badge__emblem" aria-hidden="true">◆</span>}
                            >
                                <p className="cs-mono cs-badge__name">
                                    {t(`characterSheet.badges.names.${STEP_KEYS[b.step]}`)}
                                </p>
                                {earnedBadge && result && <p className="cs-badge__result">{result}</p>}
                                {earnedBadge && b.step === "assess-qol" && (
                                    <p className="cs-mono cs-badge__private">{t("characterSheet.level.private")}</p>
                                )}
                                {earnedBadge && decision && (
                                    <p className="cs-badge__choice">
                                        {decision.choice_text}
                                        <time className="cs-mono cs-victory__date" dateTime={decision.created_at}>
                                            {" "}
                                            {choiceDate(decision.created_at)}
                                        </time>
                                    </p>
                                )}
                            </PlaceState>
                        );
                    })}
                </ul>
            </>
        );
    };

    return (
        <div className="cs-inner">
            {/* The character is you: the crystal in your colors, your real face at its heart */}
            <header className="cs-hero">
                {/* WP-15: the same page header as every place: back to the village, the place name, one line. */}
                <Link className="cs-link cs-back" to="/village">{tr(t, "village.backVillage", "← Village")}</Link>
                <p className="cs-mono">{t("characterSheet.eyebrow")}</p>
                {homePlace && <p className="cs-line">{placeTagline(homePlace, t, !!sheet.userId, playerName)}</p>}
                <div className="cs-crystal">
                    <SoulDodecahedron soulColors={crystalColors} size="lg" />
                    {sheet.avatarUrl && (
                        <div
                            className="cs-heart"
                            style={{ "--heart-glow": crystalColors[0] } as CSSProperties}
                        >
                            <img src={sheet.avatarUrl} alt={name} decoding="async" />
                        </div>
                    )}
                </div>
                {sheet.userId && !sheet.avatarUrl && (
                    <>
                        <div className="cs-photo">
                            <ProfilePictureUpload
                                userId={sheet.userId}
                                displayName={name}
                                size={72}
                                onUpload={() => sheet.refresh()}
                            />
                        </div>
                        <p className="cs-mono cs-photo-invite">{t("characterSheet.character.photoInvite")}</p>
                    </>
                )}
                <h1 className="cs-name">{name}</h1>
                {/* A9 (#377): the player's own biological clock, compact, in the page header. */}
                <ProfileClock className="cs-clock" />
            </header>

            <SinceYouWereHere changes={sinceChanges} />

            {(stats.length > 0 || streak) && (
                <section className="cs-stats" aria-label={t("characterSheet.stats.title")}>
                    <ul className="cs-stats__list">
                        {stats.map((s) => (
                            <li key={s.id} className="cs-stat">
                                <p className="cs-mono cs-stat__label">{t(`characterSheet.stats.${s.id}`)}</p>
                                <p className="cs-value cs-stat__value">
                                    {s.value}
                                    {s.max && <span> {s.max}</span>}
                                </p>
                                {s.change && (
                                    <p className="cs-mono cs-stat__change">
                                        {s.change.delta === 0
                                            ? t("characterSheet.stats.same", { since: s.change.since })
                                            : t("characterSheet.stats.changeSince", {
                                                  delta: `${s.change.delta > 0 ? "+" : "−"}${Math.abs(s.change.delta)}`,
                                                  since: s.change.since,
                                              })}
                                    </p>
                                )}
                            </li>
                        ))}
                        {streak && (
                            <li className="cs-stat" data-stat="streak">
                                <p className="cs-mono cs-stat__label">{t("streak.card.label", "Streak")}</p>
                                <p className="cs-value cs-stat__value">
                                    {streak.count}
                                    <span> {t("streak.card.days", { count: streak.count, defaultValue: "days" })}</span>
                                </p>
                                <p className="cs-mono cs-stat__note">
                                    {streak.status === "resting"
                                        ? t("streak.card.resting", { best: streak.best })
                                        : streakActs.todayText
                                          ? t("streak.card.today", { text: streakActs.todayText })
                                          : t("streak.card.nameToday")}
                                </p>
                                {streak.freezes > 0 && (
                                    <p className="cs-mono cs-stat__change">
                                        {t("streak.card.freezes", { count: streak.freezes })}
                                    </p>
                                )}
                            </li>
                        )}
                    </ul>
                </section>
            )}

            <ol className="cs-rooms">{rooms.map(renderRoom)}</ol>
        </div>
    );
};

const ProfileOverviewContent = () => {
    const { t } = useTranslation();
    const sheet = useCharacterSheet();

    // Fonts are scoped to this page, as on the title screen.
    useEffect(() => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = FONTS_HREF;
        document.head.appendChild(link);
        return () => link.remove();
    }, []);

    return (
        <div className="cs-root">
            <div className="cs-scene" aria-hidden="true">
                <img className="scene-art" src={SCENE_SRC} alt="" decoding="async" />
            </div>
            <div className="cs-grain" aria-hidden="true" />
            {sheet.isLoading ? (
                // Issue #370: the shared Skeleton in the shape of the sheet (crystal, name, rooms),
                // not a bare line. The text stays for screen readers.
                // The label sits on the region, not in a visible or clipped text node: a page read as text
                // (the roast, 2026-11-27) no longer finds a «Loading profile...» line while the skeleton shows.
                <div className="cs-inner" role="status" aria-busy="true" aria-label={t("profileOverview.loading")} data-testid="overview-skeleton">
                    <div className="flex flex-col items-center gap-4" aria-hidden="true">
                        <Skeleton className="h-28 w-28 rounded-full bg-white/15" />
                        <Skeleton className="h-6 w-48 bg-white/15" />
                    </div>
                    {/* A9: the clock does not wait for the save, so it is on the page from the start. */}
                    <div className="cs-hero">
                        <ProfileClock className="cs-clock" />
                    </div>
                    <ol className="cs-rooms" aria-hidden="true">
                        {[0, 1, 2, 3].map((i) => (
                            <li key={i} className="cs-room">
                                <Skeleton className="h-5 w-2/3 bg-white/15" />
                            </li>
                        ))}
                    </ol>
                </div>
            ) : sheet.loadFailed ? (
                // A failed or timed-out read: say so, never an endless loading line (#263).
                <div className="cs-inner">
                    <p className="cs-mono" role="alert">{t("profileOverview.loadFailed")}</p>
                    <button type="button" className="cs-mono" onClick={() => sheet.retry()}>
                        {t("profileOverview.retry")}
                    </button>
                    <div className="cs-hero">
                        <ProfileClock className="cs-clock" />
                    </div>
                </div>
            ) : (
                // Mounted once the save has loaded, so the open rooms start from the real state.
                <HouseSheet sheet={sheet} />
            )}
        </div>
    );
};

const ProfileOverview = () => (
    <GameShellV2>
        <ProfileOverviewContent />
    </GameShellV2>
);

export { ProfileOverviewContent };
export default ProfileOverview;
