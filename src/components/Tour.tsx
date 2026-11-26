"use client";

import { useEffect, useState } from "react";
import { invitation } from "@/invitation";
import { INTRO_DONE_EVENT } from "./MusicPlayer";

/** Each stop's `id` is a wrapper around its section in InvitationApp. */
export const TOUR_STOPS = [
  {
    id: "tour-date",
    title: "Our Wedding Day",
    text: "Our date on the calendar, with a countdown to the day.",
  },
  {
    id: "tour-story",
    title: "Our Love Story",
    text: "How it all began, in a few short chapters.",
  },
  {
    id: "tour-schedule",
    title: "The Schedule",
    text: "The program of the day, from arrival to reception.",
  },
  {
    id: "tour-attire",
    title: "What to Wear",
    text: "What to wear, and our color motif.",
  },
  {
    id: "tour-venues",
    title: "Locations",
    text: 'Both venues. Tap "Open in Google Maps" for directions.',
  },
  {
    id: "tour-photos",
    title: "Save the Date",
    text: "Swipe through our photos. Tap one to enlarge it.",
  },
  {
    id: "tour-entourage",
    title: "Entourage",
    text: "The family and friends standing with us.",
  },
  {
    id: "tour-details",
    title: "Good to Know",
    text: "Reminders, and who to call with questions.",
  },
  {
    id: "tour-faq",
    title: "Questions",
    text: "Common questions. Tap one to see the answer.",
  },
  {
    id: "tour-rsvp",
    title: "RSVP",
    text: `Now that you know the details, please reply by ${invitation.rsvp.deadline}.`,
  },
  {
    id: "tour-closing",
    title: "See You There!",
    text: `That's everything. See you on ${invitation.hero.date}!`,
  },
];

const HINT_DELAY_MS = 800;
const HINT_SHOWN_MS = 10000;

/**
 * A floating button that walks the guest through the invitation, one section at a time.
 * When the opening is over, a bubble beside it invites them to start.
 */
export default function Tour({ visible }: { visible: boolean }) {
  const [step, setStep] = useState<number | null>(null);
  const [hint, setHint] = useState(false);

  // Mounted before the tap, so it hears the intro end.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      timer = setTimeout(() => setHint(true), HINT_DELAY_MS);
    };
    window.addEventListener(INTRO_DONE_EVENT, show, { once: true });
    return () => {
      window.removeEventListener(INTRO_DONE_EVENT, show);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!hint) return;
    const timer = setTimeout(() => setHint(false), HINT_SHOWN_MS);
    return () => clearTimeout(timer);
  }, [hint]);

  useEffect(() => {
    if (step === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setStep(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const goTo = (index: number) => {
    setHint(false);
    setStep(index);
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    document
      .getElementById(TOUR_STOPS[index].id)
      ?.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: "start",
      });
  };

  if (!visible) return null;

  if (step !== null) {
    const stop = TOUR_STOPS[step];
    const isLast = step === TOUR_STOPS.length - 1;
    return (
      <div
        role="dialog"
        aria-label="Invitation tour"
        className="fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-rule bg-paper/85 py-2 pl-3 pr-2 text-left shadow-md backdrop-blur-md"
      >
        {/* Sits on the card's corner, clear of the text and the arrows. */}
        <button
          type="button"
          onClick={() => setStep(null)}
          aria-label="End tour"
          className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full border border-rule bg-paper text-ink-muted shadow-sm before:absolute before:-inset-2 hover:text-ink"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <p className="text-[0.65rem] uppercase tracking-[0.18em] text-accent">
          {step + 1}/{TOUR_STOPS.length} · {stop.title}
        </p>
        <div className="flex items-center gap-2">
          <p
            aria-live="polite"
            className="min-w-0 flex-1 text-xs leading-snug text-ink-muted"
          >
            {stop.text}
          </p>
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            disabled={step === 0}
            aria-label="Previous"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-rule text-ink hover:border-ink disabled:pointer-events-none disabled:opacity-30"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => (isLast ? setStep(null) : goTo(step + 1))}
            aria-label={isLast ? "Finish tour" : "Next"}
            className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-paper shadow-sm hover:shadow-md"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d={isLast ? "M5 12l5 5 9-10" : "M9 6l6 6-6 6"} />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-20 right-4 z-30">
      {hint && (
        <div className="absolute right-full top-1/2 mr-3 flex -translate-y-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-rule bg-paper py-1 pl-4 pr-1 text-sm text-ink shadow-md motion-safe:animate-[tour-hint_0.4s_ease-out]">
          <button type="button" onClick={() => goTo(0)} className="py-1">
            New here? Take a quick tour
          </button>
          <button
            type="button"
            onClick={() => setHint(false)}
            aria-label="Dismiss"
            className="grid size-7 place-items-center rounded-full text-ink-muted hover:text-ink"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <span
            aria-hidden="true"
            className="absolute -right-1.5 top-1/2 size-3 -translate-y-1/2 rotate-45 border-r border-t border-rule bg-paper"
          />
        </div>
      )}
      <button
        type="button"
        onClick={() => goTo(0)}
        aria-label="Take a tour of the invitation"
        className={`grid size-12 place-items-center rounded-full border border-rule bg-paper-2 text-ink shadow-md transition-colors duration-150 hover:border-ink ${hint ? "motion-safe:animate-[seal-glow_2s_ease-in-out_infinite]" : ""}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M15.5 8.5l-2 5-5 2 2-5z" />
        </svg>
      </button>
    </div>
  );
}
