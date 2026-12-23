import { describe, it, expect } from "vitest";
import {
  validInputs,
  validUpload,
  deliveryState,
  reservationAdjustment,
  estimate,
  gate,
  monthlyCap,
  result,
} from "../../../supabase/functions/_shared/businessDna";

describe("Business DNA gate", () => {
  const link = "https://buy.stripe.com/test_abc";
  it("requires the profile even for test accounts", () => {
    expect(gate(false, "a@example.com", "a@example.com", link)).toBe("hidden");
  });
  it("keeps the hold for everyone except an exact test email", () => {
    expect(gate(true, "a@example.com", "b@example.com, A@example.com", "")).toBe("allowed");
    expect(gate(true, "a@example.com", "aa@example.com", "")).toBe("soon");
    expect(gate(true, "", "", "")).toBe("soon");
    expect(gate(true, "", "", "https://buy.stripe.com.evil.org/")).toBe("soon");
    expect(gate(true, "", "", link)).toBe("payment");
  });
});
describe("monthly cost cap", () => {
  it("defaults to $50 and fails closed on invalid limits", () => {
    expect(monthlyCap()).toBe(50);
    expect(monthlyCap("0.25")).toBe(0.25);
    for (const s of ["0", "-1", "NaN", "Infinity"]) expect(monthlyCap(s)).toBe(0);
  });
  it("charges six cheap steps and one flagship pass", () => {
    expect(6 * estimate(1000, 500, 0, false) + estimate(1000, 500, 6, true)).toBeCloseTo(0.0455);
  });
});
it("requires exactly six scores and discards any verdict", () => {
  const items = Array(6).fill({ text: "Draft", score: 10, sources: ["page"], verdict: "yes" });
  expect(() => result(JSON.stringify(items.map((x) => ({ ...x, sources: ["profile"] }))))).toThrow();
  expect(result(JSON.stringify(items))).toEqual({
    sources: Array(6).fill(["page"]),
    artifacts: Array(6).fill("Draft"),
    scores: Array(6).fill(10),
  });
  expect(() => result(JSON.stringify(items.slice(1)))).toThrow();
  expect(() =>
    result(JSON.stringify([...items.slice(1), { text: "Bad", sources: ["linkedin"], score: 11 }])),
  ).toThrow();
});

it("keeps the reservation on timeout or missing usage until cost is known", () => {
  expect(reservationAdjustment(0.8)).toBe(0);
  expect(reservationAdjustment(0.8, 0.6)).toBeCloseTo(-0.2);
  expect(reservationAdjustment(0.8, 0)).toBe(-0.8);
});

it("offers retry only for interrupted sends, including old claims without a lease", () => {
  const lease = new Date(1000).toISOString();
  expect(deliveryState("sending", lease, 999)).toBe("sending");
  expect(deliveryState("sending", lease, 1000)).toBe("ready");
  expect(deliveryState("sending", null)).toBe("ready");
  expect(deliveryState("sent", null)).toBe("sent");
});

it("requires a public HTTPS hostname and validates optional LinkedIn", () => {
  const fields = { linkedin: "https://www.linkedin.com/in/test", page: "https://example.org" };
  expect(validInputs({ ...fields, linkedin: "" })).toBe(true);
  expect(validInputs(fields)).toBe(true);
  for (const change of [{ linkedin: "https://linkedin.com.example.org" }, { page: "https://127.0.0.1" }])
    expect(validInputs({ ...fields, ...change })).toBe(false);
});

it("accepts only nonempty PDF and DOCX uploads within 10 MB", () => {
  for (const name of ["profile.PDF", "resume.docx"]) {
    expect(validUpload({ name, size: 100 })).toBe(true);
    expect(validUpload({ name, size: 0 })).toBe(false);
    expect(validUpload({ name, size: 10485761 })).toBe(false);
  }
  expect(validUpload({ name: "resume.txt", size: 100 })).toBe(false);
});
