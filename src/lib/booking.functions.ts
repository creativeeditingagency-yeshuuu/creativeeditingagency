import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { bookingSchema } from "./booking.schema";

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: outcome, error } = await supabaseAdmin.rpc("save_booking_request", {
      request: {
        ...data,
        email: data.email.toLowerCase(),
        instagram: data.instagram ? data.instagram.replace(/^@?/, "@") : "",
      },
    });
    if (error) {
      console.error("Booking save failed", error);
      return { ok: false, saved: false, emailSent: false, error: "We couldn't confirm that your request was saved. Email was not sent. Please try again; an identical recent request will not be saved twice." };
    }
    const parsed = z.object({ saved: z.boolean(), duplicate: z.boolean().optional(), reason: z.string().optional() }).safeParse(outcome);
    if (!parsed.success) {
      console.error("Booking save returned an unexpected status");
      return { ok: false, saved: false, emailSent: false, error: "We couldn't confirm that your request was saved. Email was not sent. Please try again; an identical recent request will not be saved twice." };
    }
    if (!parsed.data.saved) {
      return {
        ok: false, saved: false, emailSent: false,
        error: parsed.data.reason === "email_limit"
          ? "This new request was not saved or emailed. This email address has reached the limit of 3 new requests per hour. Please wait up to an hour, or contact creativeeditingagency@gmail.com directly."
          : "This new request was not saved or emailed. The site is receiving many requests. Please wait one minute and try again.",
      };
    }
    return {
      ok: false, saved: true, emailSent: false,
      error: `${parsed.data.duplicate ? "Your request was already saved; no duplicate was created." : "Your request was saved."} Email was not sent because email sending is not set up yet. Please contact creativeeditingagency@gmail.com directly. You do not need to submit this request again.`,
    };
  });
