import { describe, expect, it } from "vitest";
import { bookingSchema } from "@/lib/booking.schema";

const valid = {
  fullName: "Test Person", brandName: "Test Brand", email: "test@example.com", instagram: "",
  service: "Video Editing", description: "I need ten reels edited from my footage.", profileLink: "", additional: "",
};

describe("booking form rules", () => {
  it("accepts a complete request with optional fields empty", () => {
    expect(bookingSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(bookingSchema.safeParse({ ...valid, email: "nope" }).success).toBe(false);
  });
  it("rejects a service that is not offered", () => {
    expect(bookingSchema.safeParse({ ...valid, service: "Video Shooting" }).success).toBe(false);
  });
  it("requires name, brand and description", () => {
    expect(bookingSchema.safeParse({ ...valid, fullName: "" }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, brandName: "" }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, description: "" }).success).toBe(false);
  });
  it("rejects filled honeypot", () => {
    expect(bookingSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false);
  });
});
