<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Booking requests are validated by the shared zod schema and saved through the service-only save_booking_request RPC; its transaction serializes duplicate checks, limits, and insertion so racing clicks cannot create duplicates. Identical requests within an hour reuse existing rows, including legacy rows; the table remains private with no public policies.
- Booking success requires email sending, not just insertion; while no sender is configured, save the enquiry and return an explicit email-unavailable error so storage cannot masquerade as delivery. Basic spam protection = honeypot field + per-email and global rate limits counted from the table.
- Site copy and data live in src/components/site/content.ts; TESTIMONIALS and PROJECTS stay empty until genuine content exists (sections hide / show empty state).
- Logo is shown unmodified via src/components/site/Logo.tsx (CSS framing only).
- Booking responses expose separate saved and emailSent flags; lock the form after a confirmed save, and show success only when both flags and ok are true, so retrying an email failure cannot create another enquiry.
