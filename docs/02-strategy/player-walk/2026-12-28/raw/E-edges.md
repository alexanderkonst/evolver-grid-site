# PERSONA E — adversarial edge pass (laptop, guest, not signed in)
Site: https://findyourtoptalent.com/ · live build assets/index-D3A0KP5-.js · walk date 2026-12-28

## Check 1 — Keyboard-only from the first screen

**1a. Tab order on the title screen (/)**
- What I did: loaded `/`, pressed Tab repeatedly, read accessibility tree for the focused node.
- What happened: Tab 1 → "Language" popup button (EN), Tab 2 → "Chat with us", Tab 3 → link "Back to village" (https://findyourtoptalent.com/village), Tab 4 → link "I: Find Your Top Talent home", Tab 5 → button "START". Focus ring: NOT visible on EN / Chat / the two header links at low zoom; "START" showed no obvious ring in the close-up of its region (region close-up showed only background texture at that point because the button had already turned into the menu).
- Note: "Back to village" and "I: Find Your Top Talent home" are decorative-looking icon links that come BEFORE the primary action, so a keyboard player needs 5 Tab presses to reach START.
- Severity: minor/polish. Player expectation: START reachable in 1 Tab press, with a visible focus ring.

**1b. Pressing START with the keyboard**
- What I did: focused "START", pressed Return.
- What happened: the button was REPLACED by a "Game menu" container with links "NEW GAME" (/village/reception), "LOAD GAME" (/auth…), "ABOUT" (/investor), "CODE" (github.com/alexanderkonst/evolver-grid-site). Focus moved to "NEW GAME" and a visible rectangular focus outline + "▸" marker appeared on it. So START can be activated by keyboard, but it opens a menu rather than starting the game — a keyboard player pressing Enter on the only button on screen lands on a menu, not in the game.
- Reversibility: no Esc test needed yet; the menu has no close control in the tree.
- Severity: minor. Expectation: PRESS START starts the game (or the menu announces itself).

**1c. Pressing Shift+Tab inside the opened Game menu**
- What I did: from focus on "NEW GAME" pressed shift+Tab.
- What happened: focus went to "CODE" (the LAST item) and the "START" button node was gone from the tree; pressing Return on CODE opened a new popup tab to https://github.com/alexanderkonst/evolver-grid-site (external site, popup it could not be predicted from a "CODE" label).
- Severity: minor. Expectation: shift+Tab steps to the previous item (or back to START), not to the last item.

**1d. Intro dialog on /village/reception**
- What I did: Enter on NEW GAME → navigated to https://findyourtoptalent.com/village/reception, "dialog Intro" appears with text "You are the fifth element." and button "SKIP INTRO". Pressed Tab once, then Escape.
- What happened: Tab 1 moved focus OUT of the dialog to the background link "← VILLAGE" (background not inert, dialog does not trap focus; also the dialog's caption text advanced). Escape removed the "SKIP INTRO" button and closed the dialog, landing on the Entry Portal page.
- Severity: major for keyboard-only: the intro dialog never receives focus (SKIP INTRO is not reachable first), and the background is focusable behind a modal.
- Player expectation: opening a modal moves focus into it, traps it, and returns it on close.
**1e. Keyboard-only on the village shell (/zone-of-genius/entry)**
- What I did: Tab 32 times from the top of the page, reading the focused node each press.
- What happened: focus order was Language → Chat with us → Back to village → I: Find Your Top Talent home → rail buttons; the primary CTA "FIND MY TOP TALENT" was only reached at **Tab 32**. Focus ring was NOT visible on the village rail buttons (close-up of "THIS MOON'S CALL" / "CAFÉ" focused shows only the usual glow/selection state, no focus outline).
- Duplicate stops: the same quarter link is focusable 3× in the rail — "Water: Matchmaking" at Tabs 7, 8 and 10, "Fire: Learning" at 13 and 15, "Earth: Collective" at 16, 19 and 21 — invisible duplicate links behind each place row.
- Disabled buttons ("Home", "Co-working", "Treasure at the waterfall", "Collective") DO take a Tab stop (correct) and show a tooltip on focus, e.g. "HOME Opens when your top talent is saved to your account. Inside: your crystal, mission and save file."
- Severity: major (32 Tab presses to the only action, no visible focus ring) + minor (duplicate hidden links).
- Player expectation: a keyboard player can reach the main action in a couple of presses and always see where they are.

**1f. Path choice ("Which way?") and Escape**
- What I did: activated "FIND MY TOP TALENT" with Enter. Screen showed "Reception knows every light in the village. Yours is next." / heading "Which way?" / buttons "FIND MY TOP TALENT" and "I'll do the guided assessment instead →". Pressed Escape.
- What happened: the page title changed to "Top Talent Reveal — Free in 5 minutes" but the URL stayed https://findyourtoptalent.com/zone-of-genius/entry; pressing **Escape silently routed the player away to https://findyourtoptalent.com/village** (the village map) — the path choice was discarded with no message and no way back except re-clicking.
- Severity: major. Expectation: Esc closes a dialog, not a chosen progress step; or the step is a URL that can be returned to.

## Check 2 — Browser Back / Forward

- What I did: with the intro open on /village/reception, and later on the village map and inside /village/cafe, attempted browser Back/Forward via Alt+Left, Alt_L+Left, BackSpace, after clicking into the page.
- What happened: no navigation at all — the tree and URL did not change ("There has been no change in the accessibility tree", URL stayed https://findyourtoptalent.com/village/cafe). In-session in-page navigation does change the URL (map pin click took /village → /village/cafe), so history entries exist, but Back could not be delivered to the browser from this harness. **Check not executable in this run — reported as untested, not as passing.**
- Related, and verified: the in-page "← VILLAGE" / "← TITLE" links are the only visible exit; the village place pages (e.g. /village/cafe) show no browser-style back affordance other than that link.
- Severity: minor (unverified Back behaviour) — flagged so it can be re-run in a real browser.

## Check 3 — Reloads

| Where reloaded | URL before | Where the reload lands | Notes / severity |
|---|---|---|---|
| Mid-intro (dialog "Intro", "You are the fifth element." + "SKIP INTRO") | /village/reception | /village/reception **without the intro dialog** — Entry Portal card, CTA now reads "ENTER" | The intro is unrecoverable on reload; no "play intro" control on the card. **Major.** |
| Portal / path choice "Which way?" | /zone-of-genius/entry (title already changed to "Top Talent Reveal — Free in 5 minutes", URL never updated) | /zone-of-genius/entry back at the "Discover your top talent" card; the path choice is gone | Step is not deep-linkable — URL/state drift. **Major.** |
| Village map | /village | /village, map renders fully, no spinner | Pass. |
| Inside a village place (Café) | /village/cafe | /village/cafe, place card renders, "Browse Events" room listed | Pass; but the same reload lost the "Others are here" presence block seen on first arrival. **Minor.** |
| Second attempt at the intro route (title → START → NEW GAME) | / | /village/reception, intro did **not** play on arrival at all | Intro is inconsistent between two identical routes; CTA label also changed from "START GAME" to "Enter Entry Portal"/"ENTER". **Major (inconsistent first-run experience).** |

## Check 4 — Village map: pins, hover, click, labels, overlap, animation
- URL: https://findyourtoptalent.com/village (title "The Digital Village · FindYourTopTalent"). Map region node "Digital Village map"; header "THE GAME OF BEING ME" / H1 "THE DIGITAL VILLAGE" / "The moon wanes. Digest."
- Hover over a pin replaces the bottom caption ("Choose a place" default) with the place blurb, e.g. "Your session with Sasha, group or one to one." (Live Room), "The Shop is open to everyone. The rest of the Market opens when your offer is saved." (Market), "Ask your AI." (My AI), "Your instrument isn't with you yet. It arrives when your top talent, mission and assets are saved. Your next move is below." (default/guest caption). Caption is a single line at bottom centre, far from the pins — no overlap with pins. PASS.
- Clicking a disabled pin ("HOME ○ NOT OPEN YET") is NOT a dead click: it focuses the pin and swaps in the explanation "Opens when your top talent is saved to your account. Inside: your crystal, mission and save file." PASS.
- Pin labels (screenshot): "COLLECTIVES HOUSE / WATER", "TREASURE AT THE WATERFALL", "LEARNING", "THIS MOON'S CALL", "LIVE ROOM", "○ NOT OPEN YET  CO-WORKING", "○ NOT OPEN YET  COLLECTIVE", "MARKET ○ SHOP OPEN", "TOWN HALL", "CAFE", "EXCALIBUR CIRCLE ○ CLOSED", "MY AI", "ENTRY PORTAL ○ UNFINISHED", "○ NOT OPEN YET  HOME".
  - MINOR: status pills ("NEXT", "○ CLOSED", "○ NOT OPEN YET", "○ UNFINISHED", "○ SHOP OPEN") are separate detached boxes placed away from the place name, so the player must infer which pill belongs to which pin (e.g. "○ NOT OPEN YET" sits ~100 px left of "CO-WORKING" and "HOME").
  - MAJOR (readability): "TOWN HALL" label at top centre sits over bright mist/sky, extremely low contrast, near-illegible; "LEARNING" and "THIS MOON'S CALL" pills over white domes also wash out. Translucent pill background is not strong enough against white architecture.
  - MINOR: pin icons (small circular glyph at left of label) collide with the label pill and with the mosaic/pool texture behind ("MY AI" pin sits on the pool; "EXCALIBUR CIRCLE" pill crosses the pool edge).
  - "CIRCLE" pill of "EXCALIBUR CIRCLE ○ CLOSED" nearly touches the "○ CLOSED" pill.
- Floating controls: bottom-right "Chat with us" pill (no overlap with pins at 1280x936); moon dial top-right; "EN" language pop up top-right. No music button on the map itself (music rail only inside shell pages) — MINOR inconsistency.
- Animation: map is a static image with a soft drifting mist/lantern glow; nothing jarring, no motion that pulls focus off pins. PASS.
- Click "CAFÉ" pin → https://findyourtoptalent.com/village/cafe. PASS.

## Check 5 — Modals / popovers / chat: Esc, close button, click outside
- "Chat with us" (top-right AND bottom-right, both present as pop up buttons): opens a dialog with "Choose the channel that feels easiest." and links WhatsApp (https://wa.me/14157073432...) and Telegram (@integralevolution). NO close button in the accessibility tree. Escape closes: PASS. Click outside closes: PASS. MINOR: no visible/discoverable close control and no focus-return confirmation for keyboard users.
- "EXCALIBUR CIRCLE ○ CLOSED" pop up button → dialog "EXCALIBUR CIRCLE" with a real "Close" button (×) that receives focus; Escape closes. PASS (good).
- "My AI" pop up button: clicking it TWICE never expanded the control and opened no dialog/popover; only the bottom caption changed to "Ask your AI." MAJOR: a control announced as "pop up button" that never opens anything — a button that appears to do nothing for a guest.
- Gated popovers: Excalibur Circle dialog offers "See the stone and the two rites" (/game/stone) and "Sign in to mark them" (/auth?redirect=%2Fzone-of-genius%2Fexcalibur). PASS for explanation, see Check 7 for the sign-in landing.

## Check 5 (cont.) — popovers, tours, chat, menus
- Language menu (top-right "EN"): opens menu with items "English", "Русский", "Español"; Escape closes and focus returns to the "EN, Language" pop up button. PASS.
- "Chat with us" popover: opens dialog "Choose the channel that feels easiest." with links WhatsApp / Telegram. No close button in tree. Esc closes; click outside closes. MINOR: no visible close control.
- "EXCALIBUR CIRCLE ○ CLOSED" pop up button: opens dialog "EXCALIBUR CIRCLE" with heading, "Opens when the sword is drawn", "YOUR FOUR SIGNALS" (Mine / Recognized / Needed / Exchange, each "Not yet"), links "See the stone and the two rites" and "Sign in to mark them", and a real "Close" button. Esc closes; Close button works and takes focus. PASS (good).
- "My AI" pop up button on the map: clicked twice — never expands, no dialog or menu appears; only the bottom caption changes ("Ask your AI." / "Your instrument isn't with you yet. It arrives when your top talent, mission and assets are saved. Your next move is below."). MAJOR: a control announced as a pop-up button that opens nothing.
- Café /game/meet tour popover ("CAFÉ / Meet people, professionally or simply. / Browse Events" with an × in the corner): its × has no accessible name (no button node in tree). Clicking it did not close the popover; the click collapsed the sidebar instead ("Hide sidebar" → "Expand sidebar"). Popover stays until the sidebar is toggled. MAJOR: undiscoverable/unnamed close control, no Esc handling.
- Café/Learning/Market "ROOMS … HIDE" toggle: collapses into a button labelled "ROOMS" (collapsed) rather than "SHOW"; clicking it re-expands. PASS with POLISH (label reads "ROOMS" both ways, not "SHOW").

## Check 6 — wrong addresses
- https://findyourtoptalent.com/xyz-not-a-page → proper 404 screen: "404" / H1 "This page is not in the village" / "The link may be old, or the page may have moved." / links "BACK TO THE VILLAGE" and "Title screen". PASS (good).
- https://findyourtoptalent.com/game/nope → same 404 screen. PASS.
- https://findyourtoptalent.com/village/nope → NO 404: silently redirected to https://findyourtoptalent.com/village (village map renders, address bar shows /village, no message). MINOR: inconsistent 404 handling; player gets no signal the link was wrong.

## Check 7 — gated screens (guest)
- "Sign in to mark them" (Excalibur Circle popover) → https://findyourtoptalent.com/auth?redirect=%2Fzone-of-genius%2Fexcalibur; H1 "Create your account", "Save your data so you don't lose it. Then keep going with mission discovery."; tabs LOG IN / SIGN UP with SIGN UP pre-selected although the trigger said "Sign in"; way back = "Back to village" link + rail. MINOR: wrong tab pre-selected for a "Sign in" trigger; MAJOR-adjacent: no "Back to where I was" button, only "Back to village" (the redirect param is not surfaced to the player).
- Rail "Log In" icon (bottom-left of village rail, icon-only, no visible label) → https://findyourtoptalent.com/auth, again SIGN UP selected, no redirect. MINOR. Also the button could not be scrolled into view by tooling (rail bottom row clipped at 1280x936 laptop viewport) — MINOR.
- Settings (rail gear) → navigates to a full page https://findyourtoptalent.com/game/settings, heading "YOUR SETTINGS" / "Your account and preferences.", tabs PROFILE / NOTIFICATIONS / EXPORT / APPEARANCE. Gate text: "You're browsing as a guest. Log in to manage your personal information, review purchases, and reset your progress." + button "LOG IN OR SIGN UP"; "Show my first name in the village" switch disabled with "Sign in to choose whether your first name shows."; "← BACK" button returns to /game/learn. PASS on explanation and way back. MAJOR: opening Settings hijacks the village rail — rail selection jumps from Learning to HOME ("HOME / Your crystal, mission and save file." sidebar, Home enabled in rail though disabled everywhere else), and the page title drops to "Find Your Top Talent".
- "Open the chest" (Treasure at the waterfall, guest) → responds with status "Find your Uniqueness first" + link "Reveal your Top Talent" → /zone-of-genius/entry. PASS (good gate, gives a next step). POLISH: the click reflows the page (heading jumps up, chest image resizes).
- Disabled Market sidebar entries carry reasons inline: "OverviewOpens when your offer is saved. Inside: your shop, and the shops of other residents." PASS.
- Market "OPEN MY SHOP" is open to a guest (no sign-in wall): "A name, the first thing you offer, and what each way of taking it costs." + "KEEP MY DRAFT" and "Your draft stays on this device. Publishing is not open yet." (not clicked — no submits).

## Check 8 — errors, broken images, spinners, dead buttons
- No on-screen console-error text, no error/exception strings seen on any page visited; no spinner or "Loading" state seen in any read (map, places, shop, settings, auth, 404 all render immediately) — nothing approached 8 s. PASS.
- No broken images: every image node carries a description and a picture handle (map hero, 11 place thumbnails, chest, arch). PASS.
- Dead / half-dead controls found: "My AI" map pop-up button (opens nothing); café tour popover × (unlabelled, does not close the popover); rail "Log In" icon (unlabelled visually, lands on SIGN UP).
- Escape is treated as "leave the place": pressing Esc on /village/waterfall and on /game/meet navigated to /village; pressing Esc on the "Which way?" path choice navigated away to /village. MAJOR.
- Keyboard focus can land on hidden duplicate links: focus reached "(focused, disabled) link Ether: Home" and "Water: Matchmaking" duplicates that are not visible; no focus ring drawn on village map/rail controls. MAJOR for keyboard/AT users.
- Wrong rail context: /village/town-hall keeps the rail on "THIS MOON'S CALL / Discover your gift" instead of Town Hall; page titles are inconsistent ("Town Hall · FindYourTopTalent", "Collectives house · FindYourTopTalent" vs "The Digital Village · FindYourTopTalent" for café/learning/live room). MINOR.
- Rail help text for Market differs by surface: map/pin "The Shop is open to everyone. The rest of the Market opens when your offer is saved." vs rail on shop page "Your shop and others'." POLISH.
