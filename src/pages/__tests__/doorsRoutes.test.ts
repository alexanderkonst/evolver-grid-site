import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { DOORS } from "@/data/doors";

const app = readFileSync(resolve(__dirname, "../../App.tsx"), "utf8");
const hasRoute = (path: string) => app.includes(`path="${path}"`);

describe("six doors: routes (issue #699)", () => {
  it.each(DOORS.map((d) => d.href))("door route %s resolves", (href) => {
    expect(hasRoute(href)).toBe(true);
  });

  it("/theory is new, /products is door 6, /library keeps working", () => {
    expect(app).toContain('<Route path="/theory" element={<TheoryPage />} />');
    expect(app).toContain('<Route path="/products" element={<ProductsPage />} />');
    expect(app).toContain('<Route path="/library" element={<Library />} />');
    expect(app).toContain('<Route path="/library/:stepId" element={<Library />} />');
  });

  it("no product subroute or old alias was removed", () => {
    for (const p of [
      "/products/evolution-portal",
      "/products/evolution-portal/karime",
      "/products/evolution-protocol",
      "/product/evolution-portal",
      "/products/pmf",
      "/products/built",
      "/products/crossing",
      "/products/vector",
      "/products/founder-read",
      "/products/pmf-core",
      "/products/build",
      "/metaetalon",
      "/meta-etalon",
      "/you",
      "/collective",
      "/etalon",
      "/ai-os",
    ]) {
      expect(hasRoute(p), p).toBe(true);
    }
  });
});
