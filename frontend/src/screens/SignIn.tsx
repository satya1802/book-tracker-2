// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const { Check } = Icons;

const PRODUCT = "Book tracker";
const mix = (colour, percent) => `color-mix(in srgb, ${colour} ${percent}%, transparent)`;

export default function Screen() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [fieldErrors, setFieldErrors] = React.useState({});
  const [formError, setFormError] = React.useState("");
  const [status, setStatus] = React.useState("idle");

  const rule = `2px solid ${brand.primaryColor}`;
  const field = { border: rule, borderRadius: brand.radius, height: 44 };
  const focus =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline focus:outline-2 focus:outline-offset-2";
  const focusColour = { outlineColor: brand.primaryColor };

  React.useEffect(() => {
    if (status !== "checking") return undefined;
    const id = setTimeout(() => {
      setStatus("done");
      navigate("library");
    }, 650);
    return () => clearTimeout(id);
  }, [status]);

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!email.trim()) next.email = "Enter the email you signed up with.";
    if (!password) next.password = "Enter your password.";
    setFieldErrors(next);
    if (Object.keys(next).length > 0) {
      setFormError("");
      return;
    }
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!looksLikeEmail || password.length < 8) {
      setFormError("That email and password don't match an account. Check both and try again.");
      return;
    }
    setFormError("");
    setStatus("checking");
  };

  const busy = status === "checking";

  return (
    <div
      className="flex min-h-screen flex-col bg-white"
      style={{ color: brand.primaryColor, fontFamily: brand.fontBody }}
    >
      <style>{`
        @keyframes bt-note-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .bt-note { animation: bt-note-in 160ms ease-out both; }
        @media (prefers-reduced-motion: reduce) { .bt-note { animation: none; } }
      `}</style>

      <header
        className="flex items-center justify-between gap-4 px-6 py-5 sm:px-10"
        style={{ borderBottom: rule }}
      >
        <p className="text-lg font-bold tracking-tight" style={{ fontFamily: brand.fontHeading }}>
          {PRODUCT}
        </p>
        <p className="text-xs font-semibold uppercase tracking-[0.18em]">Private reading log</p>
      </header>

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-[440px_minmax(0,1fr)]">
        <main
          className="flex flex-col justify-center border-b-2 px-6 py-10 sm:px-10 lg:border-b-0 lg:border-r-2 lg:py-12"
          style={{ borderColor: brand.primaryColor }}
        >
          <h1
            data-wf="b-0-0"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ fontFamily: brand.fontHeading }}
          >
            Sign in to Book tracker
          </h1>
          <p className="mt-2 text-sm" style={{ color: brand.neutralColor }}>
            Your shelves, ratings and notes are waiting where you left them.
          </p>

          {status === "done" ? (
            <div role="status" className="bt-note mt-8 px-4 py-4 text-sm" style={{ border: rule }}>
              <p className="font-bold">Signed in as {email.trim()}.</p>
              <p className="mt-1" style={{ color: brand.neutralColor }}>
                Opening your library.
              </p>
            </div>
          ) : (
            <React.Fragment>
              <p
                className="bt-note mt-8 px-4 py-3 text-xs leading-relaxed"
                style={{
                  border: `1px solid ${mix(brand.primaryColor, 25)}`,
                  color: brand.neutralColor,
                }}
              >
                You were signed out after 30 minutes of no activity. Nothing was lost: every book,
                status and note is still on your shelves.
              </p>

              <form data-wf="b-1-0" className="mt-6 space-y-5" onSubmit={submit} noValidate>
                {formError ? (
                  <p
                    role="alert"
                    className="bt-note flex items-start gap-2 px-3 py-3 text-sm font-semibold"
                    style={{ border: `2px solid ${brand.accentColor}` }}
                  >
                    <Icons.AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{formError}</span>
                  </p>
                ) : null}

                <div className="space-y-2">
                  <label
                    htmlFor="signin-email"
                    className="block text-[11px] font-bold uppercase tracking-[0.16em]"
                  >
                    Email
                  </label>
                  <input
                    data-wf="i-1-0-0"
                    id="signin-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={fieldErrors.email ? "true" : undefined}
                    aria-describedby={fieldErrors.email ? "signin-email-error" : undefined}
                    className={`w-full bg-white px-3 text-sm outline-none ${focus}`}
                    style={{ ...field, ...focusColour }}
                  />
                  {fieldErrors.email ? (
                    <p id="signin-email-error" className="text-xs font-semibold">
                      {fieldErrors.email}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="signin-password"
                    className="block text-[11px] font-bold uppercase tracking-[0.16em]"
                  >
                    Password
                  </label>
                  <input
                    data-wf="i-1-0-1"
                    id="signin-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-invalid={fieldErrors.password ? "true" : undefined}
                    aria-describedby={fieldErrors.password ? "signin-password-error" : undefined}
                    className={`w-full bg-white px-3 text-sm outline-none ${focus}`}
                    style={{ ...field, ...focusColour }}
                  />
                  {fieldErrors.password ? (
                    <p id="signin-password-error" className="text-xs font-semibold">
                      {fieldErrors.password}
                    </p>
                  ) : null}
                </div>

                <button
                  data-wf="b-2-0"
                  type="submit"
                  disabled={busy}
                  aria-busy={busy}
                  className={`h-11 w-full text-sm font-bold uppercase tracking-[0.16em] text-white transition-opacity duration-150 disabled:opacity-60 ${focus}`}
                  style={{
                    backgroundColor: brand.primaryColor,
                    borderRadius: brand.radius,
                    ...focusColour,
                  }}
                >
                  {busy ? "Checking your details" : "Sign in"}
                </button>
              </form>

              <p className="mt-6 text-sm">
                <button
                  data-wf="b-3-0"
                  type="button"
                  onClick={() => navigate("register")}
                  className={`font-bold underline underline-offset-4 ${focus}`}
                  style={focusColour}
                >
                  New here? Create an account
                </button>
              </p>
            </React.Fragment>
          )}
        </main>

        <section className="flex flex-col justify-end px-6 py-10 sm:px-10 lg:py-12">
          <p className="pt-3 text-xs" style={{ borderTop: rule, color: brand.neutralColor }}>
            Free to use. No payments, no plans, no reading data sold on.
          </p>
        </section>
      </div>
    </div>
  );
}
