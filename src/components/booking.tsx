"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { ArrowLeft, ArrowRight, CalendarCheck2, Check } from "lucide-react";
import { SERVICES, SLOTS, type ServiceId } from "@/lib/content";

const STEPS = ["Treatment", "Date & time", "Your details"];

// Next 10 opening days (clinic is closed on Sundays). Fixed start date keeps
// the demo deterministic for screenshots; swap for `new Date()` in production.
function openingDays(start = new Date("2026-12-07T09:00:00")) {
  const days: Date[] = [];
  for (let d = new Date(start); days.length < 10; d.setDate(d.getDate() + 1)) {
    if (d.getDay() !== 0) days.push(new Date(d));
  }
  return days;
}

// Pseudo-availability so some slots look booked.
const isTaken = (dayIdx: number, slotIdx: number) => (dayIdx * 3 + slotIdx * 5) % 7 === 0;

export function Booking({ compact = false }: { compact?: boolean }) {
  const days = useMemo(() => openingDays(), []);
  const [step, setStep] = useState(0);
  const [service, setService] = useState<ServiceId>("checkup");
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", note: "" });
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);

  const svc = SERVICES.find((s) => s.id === service)!;
  const errors = {
    name: form.name.trim().length < 2 ? "Please enter your name" : "",
    phone: !/^[+()\d\s-]{7,}$/.test(form.phone) ? "Enter a valid phone number" : "",
    email: form.email && !/^\S+@\S+\.\S+$/.test(form.email) ? "Check your email address" : "",
  };
  const valid = !errors.name && !errors.phone && !errors.email;
  const dateLabel = days[day].toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  if (done) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-8 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-sea-100 text-sea-700">
          <CalendarCheck2 size={30} />
        </span>
        <h3 className="mt-5 font-display text-3xl">You&apos;re booked, {form.name.split(" ")[0]}!</h3>
        <p className="mt-3 max-w-xs text-sm text-night/70">
          {svc.name} on <b>{dateLabel}</b> at <b>{slot}</b>. We&apos;ve sent a confirmation text to {form.phone}.
        </p>
        <button onClick={() => { setDone(false); setStep(0); setSlot(null); }} className="btn-light mt-6">Book another visit</button>
      </div>
    );
  }

  return (
    <div className={clsx("flex h-full flex-col", compact ? "p-6" : "p-7 md:p-8")}>
      <div className="flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <span className={clsx("grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold", i < step ? "bg-sea-600 text-white" : i === step ? "bg-night text-white" : "bg-sand-100 text-night/50")}>
              {i < step ? <Check size={14} /> : i + 1}
            </span>
            <span className={clsx("hidden text-xs font-semibold sm:block", i === step ? "text-night" : "text-night/50")}>{s}</span>
            {i < STEPS.length - 1 && <span className="h-px flex-1 bg-night/10" />}
          </div>
        ))}
      </div>

      <div className="mt-6 flex-1">
        {step === 0 && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <button
                key={s.id}
                onClick={() => setService(s.id)}
                className={clsx("rounded-2xl border p-3.5 text-left transition", service === s.id ? "border-sea-600 bg-sea-50 ring-1 ring-sea-600" : "border-night/10 hover:border-night/30")}
              >
                <p className="text-sm font-bold">{s.name}</p>
                <p className="mt-0.5 text-xs text-night/60">{s.price} · {s.time}</p>
              </button>
            ))}
          </div>
        )}

        {step === 1 && (
          <div>
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
              {days.map((d, i) => (
                <button
                  key={i}
                  onClick={() => { setDay(i); setSlot(null); }}
                  className={clsx("w-[62px] shrink-0 rounded-2xl border py-2.5 text-center transition", day === i ? "border-night bg-night text-white" : "border-night/10 bg-white hover:border-night/30")}
                >
                  <span className="block text-[11px] font-semibold uppercase opacity-70">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                  <span className="block text-lg font-bold">{d.getDate()}</span>
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs font-semibold text-night/60">Available times · {dateLabel}</p>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {SLOTS.map((t, i) => {
                const taken = isTaken(day, i);
                return (
                  <button
                    key={t}
                    disabled={taken}
                    onClick={() => setSlot(t)}
                    className={clsx(
                      "rounded-xl border py-2.5 text-sm font-semibold transition",
                      taken && "cursor-not-allowed border-transparent bg-sand-100 text-night/30 line-through",
                      !taken && slot === t && "border-sea-600 bg-sea-600 text-white",
                      !taken && slot !== t && "border-night/10 bg-white hover:border-sea-500",
                    )}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-sea-50 px-4 py-3 text-sm">
              <b>{svc.name}</b> · {dateLabel} at {slot}
            </div>
            {([
              ["name", "Full name", "Jane Miller"],
              ["phone", "Phone", "(555) 123-4567"],
              ["email", "Email (optional)", "jane@email.com"],
            ] as const).map(([key, label, ph]) => (
              <label key={key} className="block">
                <span className="text-xs font-semibold text-night/70">{label}</span>
                <input
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  placeholder={ph}
                  className={clsx("mt-1 w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-sea-600", touched && errors[key] ? "border-rose-400" : "border-night/15")}
                />
                {touched && errors[key] && <span className="mt-1 block text-xs text-rose-600">{errors[key]}</span>}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center gap-3">
        {step > 0 && (
          <button onClick={() => setStep(step - 1)} className="btn-light !px-4" aria-label="Back">
            <ArrowLeft size={16} />
          </button>
        )}
        <button
          disabled={step === 1 && !slot}
          onClick={() => {
            if (step < 2) return setStep(step + 1);
            setTouched(true);
            if (valid) setDone(true);
          }}
          className="btn-dark flex-1 disabled:opacity-40"
        >
          {step < 2 ? "Continue" : "Confirm appointment"} <ArrowRight size={16} />
        </button>
      </div>
      <p className="mt-3 text-center text-[11px] text-night/50">Free cancellation up to 24 h before · No payment needed now</p>
    </div>
  );
}
