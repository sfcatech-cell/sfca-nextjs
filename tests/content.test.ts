import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { articleUrl, facts, firm, growthSteps, leadership, navigation, sectors, services, strengths, team } from "../app/content";
import { draftEnquiry } from "../app/contact";
import { transactions } from "../app/transactions-data";

describe("Public site content", () => {
  it("keeps the two corporate profile groups distinct and has a portrait for each person", () => {
    expect(leadership).toHaveLength(12);
    expect(team).toHaveLength(9);
    const people = [...leadership, ...team];
    expect(new Set(people.map(person => person.id)).size).toBe(people.length);
    for (const [folder, members] of Object.entries({ leadership, team })) {
      const portraits = readdirSync(`public/${folder}`).filter(file => file.endsWith(".webp"));
      expect(portraits.sort()).toEqual(members.map(person => `${person.id}.webp`).sort());
    }
  });

  it("includes each published company once with a logo and an illustration", () => {
    expect(navigation).toContainEqual(["transactions", "Transactions"]);
    expect(transactions).toHaveLength(11);
    expect(new Set(transactions.map(({ id }) => id)).size).toBe(transactions.length);
    for (const { id, name, sector, description } of transactions) {
      expect(name && sector && description).toBeTruthy();
      expect(existsSync(`public/transactions/logos/${id}.webp`)).toBe(true);
      expect(existsSync(`public/transactions/${id}.webp`)).toBe(true);
    }
    expect(transactions.slice(0, 3).map(item => item.id)).toEqual(["sun-pharma", "euroteck", "trackon"]);
    for (const item of transactions) {
      if (item.transaction) expect(item.description).toContain("Springforth");
    }
    expect(transactions.filter(item => !item.transaction).map(item => item.id))
      .toEqual(["andromeda"]);
  });

  it("has a dedicated illustration for each firm statistic and strength", () => {
    const icons = [...facts, ...strengths].map(({ icon }) => icon);
    expect(new Set(icons).size).toBe(icons.length);
    for (const icon of icons) expect(existsSync(`public/icons/${icon}.webp`)).toBe(true);
  });

  it("has artwork for each of the nine sectors", () => {
    expect(sectors).toHaveLength(9);
    for (const {id} of sectors) expect(existsSync(`public/sectors/${id}.webp`)).toBe(true);
  });

  it("includes all 23 event thumbnails and full photos", () => {
    expect(navigation).toContainEqual(["events", "Events"]);
    for (let slot = 1; slot <= 23; slot++) {
      expect(existsSync(`public/events/${slot}-small.webp`)).toBe(true);
      expect(existsSync(`public/events/${slot}.webp`)).toBe(true);
    }
  });

  it("pairs every growth step with an illustration and a mobile label", () => {
    expect(growthSteps.map(step => step.id)).toEqual([
      "capital", "opportunities", "structure", "execution", "growth",
    ]);
    for (const step of growthSteps) {
      expect(existsSync(`public/growth/${step.id}.webp`)).toBe(true);
      expect(step.compact).toHaveLength(2);
      expect(step.detail.length).toBeGreaterThan(0);
    }
  });

  it("keeps the insight and all service links addressable", () => {
    expect(existsSync(`app${articleUrl}page.tsx`)).toBe(true);
    expect(services).toHaveLength(5);
    const ids = [...navigation.map(([id]) => id), ...services.map(({id}) => id)];
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("Consultation email draft", () => {
  it("encodes special characters without changing the recipient or adding query fields", () => {
    const form = new FormData();
    form.set("interest", "Mergers & Acquisitions");
    form.set("name", "S. Rao");
    form.set("phone", "+91 12345 67890");
    form.set("email", "s+info@example.org");
    form.set("message", "A & B #2? &cc=someone@example.org");
    const draft = new URL(draftEnquiry(form));
    expect(draft.protocol).toBe("mailto:");
    expect(draft.pathname).toBe(firm.email);
    expect(draft.searchParams.get("subject")).toContain("Mergers & Acquisitions");
    expect(draft.searchParams.get("body")).toContain("s+info@example.org");
    expect(draft.searchParams.get("body")).toContain(form.get("message"));
    expect(draft.searchParams.has("cc")).toBe(false);
  });

  it("works without a phone or message", () => {
    const draft = new URL(draftEnquiry(new FormData()));
    expect(draft.searchParams.get("body")).toContain("arrange a consultation");
    expect(draft.searchParams.get("body")).not.toContain("Phone:");
  });
});
