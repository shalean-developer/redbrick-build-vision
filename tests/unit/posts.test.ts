import { expect, test } from "vitest";
import { hasContactDetails, ideas, maxPostLength, nextSlot, postAlert, postPhoto, starters, today } from "@/lib/posts";
import { portfolio } from "@/lib/projects";

test("posts go on the next free Tuesday", () => {
  expect(nextSlot([], "2026-12-31")).toBe("2027-01-05");
  expect(nextSlot([], "2027-01-05")).toBe("2027-01-12");
  expect(nextSlot(["2027-01-05", "2027-01-19"], "2026-12-31")).toBe("2027-01-12");
  expect(today(new Date("2026-12-31T22:30:00Z"))).toBe("2027-01-01");
});
test("the plan asks for action only when it is due, and never assumes that Google published anything", () => {
  const on = "2027-01-05";
  expect(postAlert({ status: "ready", planned_for: "2027-01-06" }, on)).toBe("");
  expect(postAlert({ status: "ready", planned_for: on }, on)).toBe("Post today");
  expect(postAlert({ status: "draft", planned_for: "2027-01-04" }, on)).toBe("Late");
  expect(postAlert({ status: "scheduled", planned_for: "2027-01-04" }, on)).toContain("Check");
  expect(postAlert({ status: "posted", planned_for: "2027-01-04" }, on)).toBe("");
});
test("every idea can be posted as it is, and states the area and year of its job", () => {
  const list = ideas(portfolio);
  expect(new Set(list.map((i) => i.key)).size).toBe(list.length);
  for (const i of list) {
    expect(i.body.length, i.key).toBeLessThanOrEqual(maxPostLength);
    expect(hasContactDetails(i.body), i.key).toBe(false);
    expect(i.body, i.key).not.toMatch(/R\d/);
    expect(postPhoto(i), i.key).toBeTruthy();
  }
  for (const s of starters) {
    const job = portfolio.find((p) => p.slug === s.photo)!;
    expect(s.body, s.key).toContain(job.location);
    expect(s.body, s.key).toContain(job.year!);
  }
});
test("contact details are noticed, but years, prices and lists are not", () => {
  for (const t of ["Call 068 594 3091", "Call +27 68 594 3091", "mail a@b.co.za"]) expect(hasContactDetails(t), t).toBe(true);
  for (const t of ["In 2026 we did 10 roofs", "From R1 000 000", "1. One\n2. Two"]) expect(hasContactDetails(t), t).toBe(false);
});
