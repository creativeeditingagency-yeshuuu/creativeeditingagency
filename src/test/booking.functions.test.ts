import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({ inputValidator: () => ({ handler: (handler: unknown) => handler }) }),
}));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: { rpc: mocks.rpc } }));

import { submitBooking } from "@/lib/booking.functions";
import type { BookingInput } from "@/lib/booking.schema";

const booking: BookingInput = {
  fullName: "Email Integration Test", brandName: "Test Brand", email: "creativeeditingagency@gmail.com",
  instagram: "brand", service: "Video Editing", description: "Please edit our existing footage into a short video.",
  profileLink: "", additional: "", website: "",
};
type Result = { ok: boolean; saved: boolean; emailSent: boolean; error: string };
const handler = submitBooking as unknown as (input: { data: BookingInput }) => Promise<Result>;

describe("booking save and email status", () => {
  beforeEach(() => {
    mocks.rpc.mockReset();
    mocks.rpc.mockResolvedValue({ data: { saved: true, duplicate: false }, error: null });
  });
  it("reports a saved request without claiming email success", async () => {
    expect(await handler({ data: booking })).toMatchObject({ ok: false, saved: true, emailSent: false });
    expect(mocks.rpc).toHaveBeenCalledWith("save_booking_request", { request: { ...booking, instagram: "@brand" } });
  });
  it("recognizes an already-saved request before treating retries as new requests", async () => {
    mocks.rpc.mockResolvedValue({ data: { saved: true, duplicate: true }, error: null });
    expect(await handler({ data: booking })).toMatchObject({ ok: false, saved: true, emailSent: false });
    expect(mocks.rpc).toHaveBeenCalledTimes(1);
  });
  it("does not report a rate-limited new request as saved", async () => {
    mocks.rpc.mockResolvedValue({ data: { saved: false, reason: "email_limit" }, error: null });
    expect(await handler({ data: booking })).toMatchObject({ ok: false, saved: false, emailSent: false });
  });
  it("does not report database errors as a save or email success", async () => {
    mocks.rpc.mockResolvedValue({ data: null, error: { message: "Save failed" } });
    expect(await handler({ data: booking })).toMatchObject({ ok: false, saved: false, emailSent: false });
  });
});