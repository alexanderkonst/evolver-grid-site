/**
 * Where the Excalibur session with Sasha is booked (group or individual).
 *
 * One address for both surfaces of roadmap Step 4: the stone on the Excalibur page (4.1, «with D the stone
 * opens onto the booking of the Excalibur session») and the closed hall on the Village map (4.5, «when D is
 * logged the door opens onto the same booking as 4.1»). Import it from here; never write the link twice.
 *
 * The link is the FMF booking: «The FMF session is in fact the Excalibur session» (Sasha 2026-11-29,
 * docs/harvest/harvest-log.md), and the same address the /fmf page books on (src/pages/FounderMarketFit.tsx).
 * Sasha has not confirmed this link for the hall yet (noted in the PR for #867); change it in this one place.
 */
export const EXCALIBUR_BOOKING_HREF = "https://cal.com/aleksandrkonstantinov/fmf";
