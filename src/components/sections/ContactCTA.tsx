import { useState } from "react";
import { useForm } from "react-hook-form";
import { GlassBackdrop } from "@/components/visuals/GlassBackdrop";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_ENDPOINT, PRIVACY_PATH, PUBLIC_EMAIL } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";
import { launch } from "@/lib/launch";

interface FormValues {
  name: string;
  email: string;
  /** Optional: joining the waitlist shouldn't require writing a message */
  message: string;
  consent: boolean;
}

// Validation as react-hook-form rules; no schema library needed for four fields
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const rules = {
  name: {
    validate: (v: string) => v.trim().length >= 2 || "Please enter your name",
  },
  email: {
    required: "Enter a valid email address",
    pattern: { value: EMAIL, message: "Enter a valid email address" },
  },
  message: {
    validate: (v: string) => v.trim().length <= 1000 || "Please keep your message under 1000 characters",
  },
  consent: {
    validate: (v: boolean) => v || "Please confirm you agree to be contacted",
  },
};

type SubmitResult = { via: "api" | "email" };

/**
 * Sends the message to VITE_CONTACT_ENDPOINT (JSON POST, Formspree-compatible).
 * Without an endpoint, opens the visitor's email client with the message pre-filled
 * so nothing is silently lost. With neither an endpoint nor a published email there is
 * nowhere to send it, so it fails visibly (production builds require one of the two).
 */
async function submitContact(values: FormValues): Promise<SubmitResult> {
  if (!CONTACT_ENDPOINT) {
    if (!PUBLIC_EMAIL) throw new Error("No contact endpoint or email configured");
    const subject = encodeURIComponent(`PulzFit sign-up: ${values.name}`);
    const body = encodeURIComponent(
      `${values.message || "Please keep me updated about PulzFit."}\n\n— ${values.name} (${values.email})`
    );
    window.location.href = `mailto:${PUBLIC_EMAIL}?subject=${subject}&body=${body}`;
    return { via: "email" };
  }

  const res = await fetch(CONTACT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    // The backend (INT-09) stores consent with its timestamp
    body: JSON.stringify({ ...values, consentAt: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`Submission failed (${res.status})`);
  return { via: "api" };
}

export function ContactCTA() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { name: "", email: "", message: "", consent: false },
  });

  // One request with no caching or retries: plain state covers it
  const [status, setStatus] = useState<"idle" | "pending" | "error">("idle");
  const [result, setResult] = useState<SubmitResult | null>(null);

  const onSubmit = async (values: FormValues) => {
    if (status === "pending") return;
    setStatus("pending");
    try {
      const res = await submitContact({ ...values, name: values.name.trim(), message: values.message.trim() });
      // GA4 recommended event for a waitlist sign-up (no personal data sent)
      trackEvent("generate_lead", { method: res.via });
      reset();
      setResult(res);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="relative isolate overflow-hidden rounded-2xl border border-pulz-200 bg-gradient-to-br from-pulz-100 via-white to-pulz-100/50 p-8 shadow-card md:p-14">
          <GlassBackdrop layout="right" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-pulz-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-pulz-400/10 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="eyebrow">Get started today</span>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
                  Begin your{" "}
                  <span className="text-gradient-brand">wellness journey</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  Join the PulzFit community or talk to our team. Get launch
                  updates, exclusive offers and early access to new health
                  features.
                </p>
              </Reveal>
              {launch.showPurchaseTerms && (
                <Reveal delay={0.15}>
                  <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                  {["Free shipping", "30-day returns", "2-year warranty"].map(
                    (item) => (
                      <span
                        key={item}
                        className="flex items-center gap-2 text-muted-foreground"
                      >
                        <CheckCircle2 className="h-4 w-4 text-pulz-ink" />
                        {item}
                      </span>
                    )
                  )}
                  </div>
                </Reveal>
              )}
            </div>

            <Reveal direction="left">
              <div className="glass-strong rounded-3xl p-6 md:p-8">
                <AnimatePresence mode="wait">
                  {result ? (
                    <m.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-10 text-center"
                    >
                      <m.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="flex h-16 w-16 items-center justify-center rounded-full bg-pulz-500/15 text-pulz-ink"
                      >
                        <CheckCircle2 className="h-8 w-8" />
                      </m.div>
                      <h3 className="mt-5 font-display text-xl font-bold">
                        {result.via === "email"
                          ? "Almost there!"
                          : "Message sent!"}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {result.via === "email"
                          ? `Your email app should have opened with your message — just hit send. Or write to us at ${PUBLIC_EMAIL}.`
                          : "Thanks for reaching out. We'll be in touch shortly."}
                      </p>
                      <Button
                        variant="outline"
                        className="mt-6"
                        onClick={() => setResult(null)}
                      >
                        Send another message
                      </Button>
                    </m.div>
                  ) : (
                    <m.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      // POST (never GET) so a submit before hydration can't put the email in the URL
                      method="post"
                      action={CONTACT_ENDPOINT || undefined}
                      onSubmit={handleSubmit(onSubmit)}
                      className="space-y-5"
                      noValidate
                    >
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          autoComplete="name"
                          required
                          placeholder="Alex Morgan"
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? "name-error" : undefined}
                          {...register("name", rules.name)}
                        />
                        {errors.name && (
                          <p id="name-error" role="alert" className="text-xs font-medium text-red-700">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          required
                          placeholder="you@example.com"
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "email-error" : undefined}
                          {...register("email", rules.email)}
                        />
                        {errors.email && (
                          <p id="email-error" role="alert" className="text-xs font-medium text-red-700">
                            {errors.email.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">
                          Message{" "}
                          <span className="font-normal text-muted-foreground">(optional)</span>
                        </Label>
                        <Textarea
                          id="message"
                          placeholder="I'd love to learn more about PulzFit..."
                          aria-invalid={!!errors.message}
                          aria-describedby={errors.message ? "message-error" : undefined}
                          {...register("message", rules.message)}
                        />
                        {errors.message && (
                          <p id="message-error" role="alert" className="text-xs font-medium text-red-700">
                            {errors.message.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-start gap-3">
                          <input
                            id="consent"
                            type="checkbox"
                            required
                            className="mt-0.5 h-4 w-4 shrink-0 rounded border-pulz-300 accent-pulz-700"
                            aria-invalid={!!errors.consent}
                            aria-describedby={errors.consent ? "consent-error" : undefined}
                            {...register("consent", rules.consent)}
                          />
                          <Label htmlFor="consent" className="text-xs font-normal leading-relaxed text-muted-foreground">
                            I agree that PulzFit may store my name and email to send me launch
                            updates. I can unsubscribe at any time.
                            {PRIVACY_PATH && (
                              <>
                                {" "}
                                <a href={PRIVACY_PATH} className="underline hover:text-foreground">
                                  Privacy policy
                                </a>
                              </>
                            )}
                          </Label>
                        </div>
                        {errors.consent && (
                          <p id="consent-error" role="alert" className="text-xs font-medium text-red-700">
                            {errors.consent.message}
                          </p>
                        )}
                      </div>

                      <Button
                        type="submit"
                        variant="gradient"
                        className="w-full"
                        disabled={status === "pending"}
                      >
                        {status === "pending" ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            {launch.formSubmit} <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </Button>

                      {status === "error" && (
                        <p role="alert" className="text-center text-xs font-medium text-red-700">
                          Something went wrong. Please try again
                          {PUBLIC_EMAIL ? (
                            <>
                              {" "}or email{" "}
                              <a className="underline" href={`mailto:${PUBLIC_EMAIL}`}>
                                {PUBLIC_EMAIL}
                              </a>
                            </>
                          ) : (
                            " later"
                          )}
                          .
                        </p>
                      )}
                    </m.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
