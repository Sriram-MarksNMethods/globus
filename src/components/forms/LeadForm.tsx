"use client";

import { startTransition, useActionState, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { sendLead, type LeadState } from "@/app/actions/send-lead";
import { CORNER_ICON, FillingPlus } from "@/components/ui/Button";

/*
  Wraps a form's fields: sends them with the `sendLead` server action and shows errors under the fields.
  The browser only lets it send once every required field (*) is filled; the server checks them again.
  Only when the server confirms the lead was delivered, in steps slow enough to see:
  the button shows "Sending…" (at least SENDING_AT_LEAST ms), then "Sent" with a tick; a black panel wipes up
  over the screen and the white logo rises in; then /thank-you opens, starting on the same black panel,
  which lifts away like a curtain (ThankYou.tsx).

  Usage:
    <LeadForm form="contact" submitLabel="Submit enquiry">
      <Field name="name" label="Full name" />
      ...
    </LeadForm>
*/
const START: LeadState = { status: "idle", message: "" };
const SENDING_AT_LEAST = 1000; // ms; a fast server shouldn't make the sending state flash past
const WIPE_AFTER = 600; // ms of "Sent" on the button before the panel starts
const LEAVE_AFTER = 2400; // ms after sending until /thank-you opens (the panel has covered the screen, the logo has settled)

// The server action, but never quicker than SENDING_AT_LEAST.
async function sendSlowly(previous: LeadState, data: FormData) {
  const [result] = await Promise.all([sendLead(previous, data), new Promise((done) => setTimeout(done, SENDING_AT_LEAST))]);
  return result;
}

type FormProps = { form: string; submitLabel: string; children: React.ReactNode };

/* Each finished send starts a fresh, empty form (a new `round`). Next.js keeps visited pages alive in the background,
   so without this a sent form would still be "sent" when the visitor comes back, and would go to /thank-you again. */
export function LeadForm(props: FormProps) {
  const [round, setRound] = useState(0);
  const nextRound = useCallback(() => setRound((value) => value + 1), []);
  return <LeadFormRound key={round} {...props} onDone={nextRound} />;
}

function LeadFormRound({ form, submitLabel, children, onDone }: FormProps & { onDone: () => void }) {
  const [state, action, pending] = useActionState(sendSlowly, START);
  const sent = state.status === "sent";
  // The picked project and purpose go along to /thank-you (?project=neo&purpose=…), which offers that project's brochure.
  const [chosen, setChosen] = useState("");

  // Have the thank-you page ready, then go there once the wipe has covered the screen.
  const router = useRouter();
  useEffect(() => {
    router.prefetch("/thank-you");
  }, [router]);
  useEffect(() => {
    if (!sent) return;
    showSentWipe();
    const timer = setTimeout(() => {
      router.push(`/thank-you${chosen}`);
      onDone(); // hidden behind the wipe: the form is empty again for next time
    }, LEAVE_AFTER);
    return () => clearTimeout(timer);
  }, [sent, router, chosen, onDone]);

  // Sent by hand (not <form action>), because React empties a form after an action runs:
  // if the server answers "please fix your phone number", everything typed would be lost.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const query = new URLSearchParams();
    const project = String(data.get("project") ?? "");
    const purpose = String(data.get("purpose") ?? "");
    if (project) query.set("project", project.toLowerCase());
    if (purpose) query.set("purpose", purpose);
    setChosen(query.size ? `?${query}` : "");
    startTransition(() => action(data));
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-[10px] md:grid-cols-2">
      <input type="hidden" name="form" value={form} />
      {/* Spam trap: hidden from people, bots fill it in */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {children}

      {state.status === "error" && (
        <p role="alert" className="text-small text-orange md:col-span-2">
          {state.message}
        </p>
      )}

      {sent && (
        <p role="status" className="sr-only">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending || sent}
        className="group text-small relative isolate mt-[10px] flex h-[50px] flex-col justify-between overflow-hidden rounded-[5px] bg-black p-[10px] text-left text-white md:col-span-2 md:w-[217px]"
      >
        <span className="leading-none">{sent ? "Sent" : pending ? "Sending…" : submitLabel}</span>
        {sent ? <TickIcon /> : <FillingPlus fill="bg-[#333]" spinning={pending} className={CORNER_ICON} />}
        {/* While sending: a thin orange line runs along the bottom */}
        {pending && <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left animate-[sending_1.2s_ease-in-out_infinite] bg-orange" aria-hidden="true" />}
      </button>
    </form>
  );
}

/* After a confirmed send: a black panel wipes up over the whole screen and the white logo rises into the middle.
   Added straight to <body> (not part of the form), so it stays put while the form resets and the next page loads;
   ThankYou.tsx removes it once its own identical black curtain is on screen. */
function showSentWipe() {
  if (document.getElementById("sent-wipe")) return;
  const panel = document.createElement("div");
  panel.id = "sent-wipe";
  panel.setAttribute("aria-hidden", "true");
  panel.style.cssText =
    "position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:#000;clip-path:inset(100% 0 0 0)";
  const logo = document.createElement("img");
  logo.src = "/brand/globus-logo-light.svg";
  logo.alt = "";
  logo.className = "h-[70px] w-auto md:h-[100px]";
  logo.style.opacity = "0";
  panel.appendChild(logo);
  document.body.appendChild(panel);
  panel.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)" }], {
    delay: WIPE_AFTER,
    duration: 1000,
    easing: "cubic-bezier(0.76,0,0.24,1)",
    fill: "forwards",
  });
  logo.animate([{ opacity: 0, transform: "translateY(30px)" }, { opacity: 1, transform: "translateY(0)" }], {
    delay: WIPE_AFTER + 700,
    duration: 800,
    easing: "cubic-bezier(0.25,0.74,0.22,0.99)",
    fill: "forwards",
  });
}

/* The tick that replaces the plus once sent: drawn in a stroke. */
function TickIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className={CORNER_ICON}>
      {/* Drawn to the same 16px box edges as the plus, so it lands exactly where the plus was. */}
      <motion.path
        d="M0.6 9.4L5.6 15.2L15.4 0.8"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      />
    </svg>
  );
}

// Touch screens get 16px text: iOS Safari zooms the page into any smaller field when it is tapped.
const INPUT = "text-body normal-case pointer-coarse:text-[16px] h-[50px] w-full rounded-[5px] bg-white px-[10px] outline-none focus:ring-1 focus:ring-black";

/* One text input with its label. `wide` makes it span both columns. */
export function Field({
  name, label, type = "text", autoComplete, required = true, wide = false,
}: {
  name: string; label: string; type?: string; autoComplete?: string; required?: boolean; wide?: boolean;
}) {
  return (
    <label className={`text-small block text-grey ${wide ? "md:col-span-2" : ""}`}>
      {label}
      {required && " *"}
      <input name={name} type={type} autoComplete={autoComplete} required={required} className={`${INPUT} mt-[6px] text-black`} />
    </label>
  );
}

/* A dropdown with its label. `defaultValue` pre-picks one of the options. */
export function SelectField({
  name, label, options, wide = false, defaultValue,
}: {
  name: string; label: string; options: string[]; wide?: boolean; defaultValue?: string;
}) {
  return (
    <label className={`text-small block text-grey ${wide ? "md:col-span-2" : ""}`}>
      {label} *
      <select name={name} required defaultValue={defaultValue && options.includes(defaultValue) ? defaultValue : ""} className={`${INPUT} mt-[6px] text-black`}>
        <option value="" disabled>
          Select
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

/* A longer text box (optional by default). */
export function MessageField({ name, label }: { name: string; label: string }) {
  return (
    <label className="text-small block text-grey md:col-span-2">
      {label}
      <textarea name={name} rows={4} className="text-body normal-case pointer-coarse:text-[16px] pointer-coarse:leading-[20px] mt-[6px] w-full rounded-[5px] bg-white p-[10px] text-black outline-none focus:ring-1 focus:ring-black" />
    </label>
  );
}

/* The consent tick-box every form needs before it can be sent. */
export function Consent({ text }: { text: string }) {
  return (
    <label className="text-small flex items-start gap-3 text-grey md:col-span-2">
      <input type="checkbox" name="consent" value="yes" required className="mt-[2px] size-4 shrink-0 accent-black" />
      <span>{text} *</span>
    </label>
  );
}
