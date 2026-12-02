import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { bookingSchema, SERVICES, type BookingInput } from "@/lib/booking.schema";
import { submitBooking } from "@/lib/booking.functions";

const EMPTY: BookingInput = { fullName: "", brandName: "", email: "", instagram: "", service: "" as BookingInput["service"], description: "", profileLink: "", additional: "", website: "" };
type Errors = Partial<Record<keyof BookingInput, string>>;

const inputCls = "mt-1.5 w-full rounded-xl border border-input bg-ivory px-4 py-3 text-sm outline-hidden transition-shadow focus:border-ring focus:ring-3 focus:ring-ring/25 aria-[invalid=true]:border-destructive";

function Field({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string | undefined; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">{label}{required ? <span className="text-muted-foreground"> *</span> : <span className="text-muted-foreground"> (optional)</span>}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs text-destructive">⚠ {error}</p>}
    </div>
  );
}

export function BookingDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [form, setForm] = useState<BookingInput>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const submit = useServerFn(submitBooking);
  const mutation = useMutation({
    mutationFn: (data: BookingInput) => submit({ data }),
    onSuccess: (res) => {
      if (res.ok) { setDone(true); setForm(EMPTY); }
      else setServerError(res.error);
    },
    onError: () => setServerError("We couldn't submit your request. Please check your connection and try again."),
  });

  const set = (k: keyof BookingInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => { const n = { ...er }; delete n[k]; return n; });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    setServerError(null);
    const parsed = bookingSchema.safeParse(form);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof BookingInput;
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) document.getElementById(`bk-${first}`)?.focus();
      return;
    }
    mutation.mutate(form);
  };

  const close = (o: boolean) => {
    onOpenChange(o);
    if (!o && done) setTimeout(() => setDone(false), 300);
  };

  const a = (k: keyof BookingInput) => ({ id: `bk-${k}`, "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `bk-${k}-error` : undefined });

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto rounded-3xl border-tan/50 bg-background p-6 sm:p-10">
        {done ? (
          <div className="animate-fade-up py-8 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-tan" aria-hidden="true" />
            <DialogTitle className="mt-5 font-display text-4xl">Thank You!</DialogTitle>
            <DialogDescription className="mt-4 text-base text-foreground">Your project request has been submitted successfully.</DialogDescription>
            <p className="mt-2 text-muted-foreground">Our team will review your requirements and get back to you soon.</p>
            <button onClick={() => { close(false); document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }); }}
              className="mt-8 rounded-full bg-primary px-8 py-3.5 font-medium text-primary-foreground transition-colors hover:bg-tan">Back to Home</button>
          </div>
        ) : (
          <>
            <DialogHeader className="text-left">
              <DialogTitle className="font-display text-3xl sm:text-4xl">Start Your Project.</DialogTitle>
              <DialogDescription className="text-muted-foreground">Tell us about your brand and project requirements. We'll review your request and get back to you.</DialogDescription>
            </DialogHeader>
            <form onSubmit={onSubmit} noValidate className="mt-4 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="bk-fullName" label="Full Name" required error={errors.fullName}><input {...a("fullName")} className={inputCls} value={form.fullName} onChange={set("fullName")} maxLength={100} autoComplete="name" /></Field>
                <Field id="bk-brandName" label="Brand / Business Name" required error={errors.brandName}><input {...a("brandName")} className={inputCls} value={form.brandName} onChange={set("brandName")} maxLength={120} autoComplete="organization" /></Field>
                <Field id="bk-email" label="Email Address" required error={errors.email}><input {...a("email")} type="email" className={inputCls} value={form.email} onChange={set("email")} maxLength={255} autoComplete="email" /></Field>
                <Field id="bk-instagram" label="Instagram Username" error={errors.instagram}><input {...a("instagram")} className={inputCls} value={form.instagram} onChange={set("instagram")} maxLength={60} placeholder="@yourbrand" /></Field>
              </div>

              <fieldset aria-describedby={errors.service ? "bk-service-error" : undefined}>
                <legend className="text-sm font-medium">Select a Service <span className="text-muted-foreground">*</span></legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {SERVICES.map((s, i) => (
                    <label key={s} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-all has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/30 ${form.service === s ? "border-tan bg-sand font-medium" : "border-input bg-ivory hover:bg-cream"} ${i === 4 ? "sm:col-span-2" : ""}`}>
                      <input type="radio" name="service" value={s} id={i === 0 ? "bk-service" : undefined} checked={form.service === s} onChange={set("service")} className="accent-[var(--tan)]" />
                      {s}
                    </label>
                  ))}
                </div>
                {errors.service && <p id="bk-service-error" className="mt-1.5 text-xs text-destructive">⚠ {errors.service}</p>}
              </fieldset>

              <Field id="bk-description" label="Project Description" required error={errors.description}>
                <textarea {...a("description")} rows={5} className={inputCls} value={form.description} onChange={set("description")} maxLength={2000} placeholder="What would you like help with? Include goals, content type and how much footage you have." />
              </Field>
              <Field id="bk-profileLink" label="Social Media Profile Link" error={errors.profileLink}><input {...a("profileLink")} type="url" className={inputCls} value={form.profileLink} onChange={set("profileLink")} maxLength={300} placeholder="https://instagram.com/yourbrand" /></Field>
              <Field id="bk-additional" label="Additional Requirements" error={errors.additional}><textarea {...a("additional")} rows={3} className={inputCls} value={form.additional} onChange={set("additional")} maxLength={1000} /></Field>

              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} /></label>
              </div>

              {serverError && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">⚠ {serverError}</p>}

              <p className="text-xs leading-relaxed text-muted-foreground">Privacy: your details are used only to review and respond to this enquiry and are never shown publicly. Please never share social media passwords here.</p>

              <button type="submit" disabled={mutation.isPending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition-all hover:bg-tan disabled:opacity-70">
                {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {mutation.isPending ? "Submitting…" : "Submit Project Request"}
              </button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
