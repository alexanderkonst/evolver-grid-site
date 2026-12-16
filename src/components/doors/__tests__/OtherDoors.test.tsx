import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import OtherDoors from "../OtherDoors";
import { DOORS, type DoorId } from "@/data/doors";

const render = (current: DoorId) =>
  renderToStaticMarkup(
    <MemoryRouter>
      <OtherDoors current={current} />
    </MemoryRouter>,
  );

describe("OtherDoors (issue #699)", () => {
  it("there are exactly six doors, each with a distinct route", () => {
    expect(DOORS).toHaveLength(6);
    expect(new Set(DOORS.map((d) => d.href)).size).toBe(6);
  });

  it.each(DOORS.map((d) => d.id))("on door %s: five links, the current door left out", (id) => {
    const html = render(id);
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    const current = DOORS.find((d) => d.id === id)!;
    expect(hrefs).toHaveLength(5);
    expect(hrefs).not.toContain(current.href);
    for (const d of DOORS.filter((x) => x.id !== id)) expect(hrefs).toContain(d.href);
  });

  it("is quiet: links only, no button, no bright call to action", () => {
    const html = render("theory");
    expect(html).not.toContain("<button");
    expect(html).not.toContain("door__cta");
    expect(html).toContain('aria-labelledby="other-doors-h"');
  });

  it("each label is one plain line", () => {
    for (const d of DOORS) {
      expect(d.name).not.toMatch(/\n/);
      expect(d.line).not.toMatch(/\n/);
      expect(d.line.length).toBeLessThan(80);
    }
  });
});
