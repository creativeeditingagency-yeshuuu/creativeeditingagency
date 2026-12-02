import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  insert: vi.fn(),
  rateResult: { count: 0, error: null },
}));

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    inputValidator: () => ({ handler: (handler: unknown) => handler }),
  }),
}));

vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    from: () => ({
      insert: mocks.insert,
      select: () => ({
        eq: () => ({ gte: async () => mocks.rateResult }),
        gte: async () => mocks.rateResult,
      }),
    }),
  },
}));

import { submitBooking } from "@/lib/booking.functions";
import type { BookingInput } from "@/lib/booking.schema";

const booking: BookingInput = {
  fullName: "Email Integration Test", brandName: "Test Brand",
  email: "creativeeditingagency@gmail.com", instagram: "",
  service: "Video Editing", description: "Please edit our existing footage into a short video.",
  profileLink: "", additional: "", website: "",
};

// The mocked builder exposes the real handler without the RPC transport.
const handler = submitBooking as unknown as (input: { data: BookingInput }) => Promise<{ ok: boolean; error?: string }>;

describe("booking email success gate", () => {
  beforeEach(() => {
    mocks.insert.mockReset();
    mocks.insert.mockResolvedValue({ error: null });
  });

  it("does not report success when a request is saved but no email can be sent", async () => {
    const result = await handler({ data: booking });
    expect(mocks.insert).toHaveBeenCalledWith(expect.objectContaining({ email: "creativeeditingagency@gmail.com" }));
    expect(result.ok).toBe(false);
  });

  it("does not report success when saving fails", async () => {
    mocks.insert.mockResolvedValue({ error: { message: "Insert failed" } });
    const result = await handler({ data: booking });
    expect(result.ok).toBe(false);
  });
});