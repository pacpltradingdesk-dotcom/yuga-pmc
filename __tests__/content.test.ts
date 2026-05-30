import { describe, it, expect } from "vitest";
import { contact, stats, states } from "@/content/company";
import { plantTypes, capacities } from "@/content/pmc";
import { products } from "@/content/technology";
import { faqs } from "@/content/faq";

describe("content integrity", () => {
  it("has all 18 states", () => expect(states).toHaveLength(18));
  it("has 4 plant categories", () => expect(plantTypes).toHaveLength(4));
  it("bitumen group lists 5 products", () =>
    expect(plantTypes.find(p => p.id === "bitumen")?.points).toHaveLength(5));
  it("has 6 software products", () => expect(products).toHaveLength(6));
  it("has 8 FAQs", () => expect(faqs).toHaveLength(8));
  it("contact has correct CIN/GST", () => {
    expect(contact.cin).toBe("U46632GJ2019PTC110676");
    expect(contact.gst).toBe("24AAHCV1611L2ZD");
  });
  it("capacity table has the indicative-only note", () =>
    expect(capacities.note ?? "").toMatch(/[Ii]ndicative only/));
  it("credibility band has at least 5 stats", () =>
    expect(stats.length).toBeGreaterThanOrEqual(5));
});
