import { createServerFn } from "@tanstack/react-start";
import { bookingSchema } from "./booking.schema";

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const email = data.email.toLowerCase();

    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const minuteAgo = new Date(Date.now() - 60 * 1000).toISOString();
    const [perEmail, global] = await Promise.all([
      supabaseAdmin.from("booking_requests").select("id", { count: "exact", head: true }).eq("email", email).gte("created_at", hourAgo),
      supabaseAdmin.from("booking_requests").select("id", { count: "exact", head: true }).gte("created_at", minuteAgo),
    ]);
    if (perEmail.error || global.error) {
      console.error("Rate check failed", perEmail.error ?? global.error);
      return { ok: false as const, error: "We couldn't submit your request right now. Please try again." };
    }
    if ((perEmail.count ?? 0) >= 3 || (global.count ?? 0) >= 20) {
      return { ok: false as const, error: "Too many requests were sent recently. Please wait a little and try again." };
    }

    const { error } = await supabaseAdmin.from("booking_requests").insert({
      full_name: data.fullName,
      brand_name: data.brandName,
      email,
      instagram: data.instagram ? data.instagram.replace(/^@?/, "@") : null,
      service: data.service,
      description: data.description,
      profile_link: data.profileLink || null,
      additional: data.additional || null,
    });
    if (error) {
      console.error("Booking insert failed", error);
      return { ok: false as const, error: "We couldn't submit your request right now. Please try again." };
    }
    // Storage is not email delivery. Keep the enquiry, but do not report success
    // until a configured email sender can actually notify the owner.
    console.error("Booking email unavailable: no sender domain or email integration configured");
    return {
      ok: false as const,
      error: "Your request was saved, but we couldn't email it to our team because email sending is not set up yet. Please contact creativeeditingagency@gmail.com directly. You do not need to submit this request again.",
    };
  });
