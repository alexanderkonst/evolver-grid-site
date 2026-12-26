// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, Navigate, useLocation } from "react-router-dom";
import { ElementShortcut, elementShortcutLabel } from "@/components/game/ElementShortcut";
import { ELEMENT_ROUTES, ELEMENT_ROUTE_LIST } from "@/data/elementRoutes";
import { VILLAGE_ELEMENTS } from "@/data/villagePlaces";
import en from "@/locales/en/common.json";
import ru from "@/locales/ru/common.json";
import es from "@/locales/es/common.json";

describe("element shortcuts (row 8c slice 1)", () => {
  it("maps the five short addresses to the spec's places", () => {
    expect(ELEMENT_ROUTE_LIST.map((r) => [r.path, r.to])).toEqual([
      ["/ether", "/game/me/overview"],
      ["/air", "/game/your-ai"],
      ["/water", "/game/collaborate/matches"],
      ["/fire", "/game/learn"],
      ["/earth", "/collective"],
    ]);
    expect(ELEMENT_ROUTE_LIST.map((r) => r.key)).toEqual(VILLAGE_ELEMENTS.map((e) => e.key));
  });

  it("each short address redirects to its place (replace, the old route is untouched)", () => {
    const Where = () => <span data-testid="where">{useLocation().pathname}</span>;
    for (const r of ELEMENT_ROUTE_LIST) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[r.path]}>
          <Routes>
            {ELEMENT_ROUTE_LIST.map((x) => (
              <Route key={x.path} path={x.path} element={<Navigate to={x.to} replace />} />
            ))}
            <Route path="*" element={<Where />} />
          </Routes>
        </MemoryRouter>,
      );
      expect(screen.getByTestId("where").textContent, r.path).toBe(r.to);
      unmount();
    }
  });

  it("is one link to the short address, named «<Element>: <Place>», 44×44 by default", () => {
    for (const { key } of VILLAGE_ELEMENTS) {
      const html = renderToStaticMarkup(
        <MemoryRouter>
          <ElementShortcut element={key} lit />
        </MemoryRouter>,
      );
      expect(html).toContain(`href="${ELEMENT_ROUTES[key].path}"`);
      expect(html).toContain(`aria-label="${elementShortcutLabel(key)}"`);
      expect(html).toContain("min-w-[44px]");
      expect(html).toContain("min-h-[44px]");
    }
    expect(elementShortcutLabel("fire")).toBe("Fire: Academy");
  });

  it("has the aria-label in en, ru and es", () => {
    const pick = (d: unknown) => (d as { village: { elementShortcut: Record<string, string> } }).village.elementShortcut;
    expect(pick(en)).toEqual({ ether: "Ether: Home", air: "Air: My AI", water: "Water: Matchmaking", fire: "Fire: Academy", earth: "Earth: Collective" });
    expect(pick(ru)).toEqual({ ether: "Эфир: Дом", air: "Воздух: Мой ИИ", water: "Вода: Знакомства", fire: "Огонь: Академия", earth: "Земля: Коллектив" });
    expect(pick(es)).toEqual({ ether: "Éter: Casa", air: "Aire: Mi IA", water: "Agua: Encuentros", fire: "Fuego: Academia", earth: "Tierra: Colectivo" });
  });
});
