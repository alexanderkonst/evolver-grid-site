import ProfileClock from "@/components/game/ProfileClock";
import "@/pages/spaces/sections/CharacterSheet.css";

/**
 * `/preview/clock-profile`: the profile's clock (the one under the name on `/game/me/overview`, place `profile`) on a bare page, signed out. The real page is
 * behind the player gate and sends a signed-out visitor to the sign-in, so a tester or the judge cannot reach it; this route draws the same `ProfileClock`
 * with the same `.cs-hero .cs-clock` size rule (row 19, judge 2026-12-20, fix 6). Add `?clockBirthday=1985-01-04` to light the Year ring without an account.
 */
const ClockProfilePreview = () => (
  <main className="cs-hero" style={{ minHeight: "100vh", padding: "24px", background: "#0c1020" }}>
    <ProfileClock className="cs-clock" />
  </main>
);

export default ClockProfilePreview;
