// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.

import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const { Button, Input, Label } = UI;

const { Check, AlertCircle, CheckCircle } = Icons;

const PRODUCT = "Shelfmark";

const FIELDS = [
  {
    key: "email",
    wf: "i-2-0-0",
    label: "Email",
    type: "email",
    autoComplete: "email",
    hint: "You'll sign in with this address.",
    placeholder: "you@example.com",
  },
  {
    key: "password",
    wf: "i-2-0-1",
    label: "Password (at least 10 characters)",
    type: "password",
    autoComplete: "new-password",
    hint: "Pick a phrase you can remember. It is stored hashed, never as text.",
    placeholder: "",
  },
  {
    key: "confirm",
    wf: "i-2-0-2",
    label: "Confirm password",
    type: "password",
    autoComplete: "new-password",
    hint: "Type it a second time so a typo can't lock you out.",
    placeholder: "",
  },
];

// Addresses that already belong to an account, for the "email in use" path.
const REGISTERED = ["ingrid.svensson@kantine.se", "r.okafor@northline.co.uk"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Screen() {
  const navigate = useNavigate();
  const [values, setValues] = React.useState({ email: "", password: "", confirm: "" });
  const [errors, setErrors] = React.useState({});
  const [formError, setFormError] = React.useState(null);
  const [status, setStatus] = React.useState("idle"); // idle | submitting | done
  const refs = React.useRef({});

  const css = `
.sm-ctl:focus-visible{outline:2px solid ${brand.primaryColor};outline-offset:2px}
.sm-link:focus-visible{outline:2px solid ${brand.primaryColor};outline-offset:3px}
.sm-in{animation:smIn .2s ease-out both}
@keyframes smIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.sm-bar{animation:smBar 1s linear infinite}
@keyframes smBar{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
@media (prefers-reduced-motion:reduce){.sm-in,.sm-bar{animation:none}}
`;

  // Pretend round-trip to POST /auth/register.
  React.useEffect(() => {
    if (status !== "submitting") return undefined;
    const t = setTimeout(() => {
      if (REGISTERED.includes(values.email.trim().toLowerCase())) {
        setStatus("idle");
        setFormError(
          "That email already has a Shelfmark account. Sign in instead, or register another address.",
        );
        const el = refs.current.email;
        if (el) el.focus();
      } else {
        setStatus("done");
      }
    }, 850);
    return () => clearTimeout(t);
  }, [status, values.email]);

  React.useEffect(() => {
    if (status !== "done") return undefined;
    const t = setTimeout(() => navigate("library"), 1400);
    return () => clearTimeout(t);
  }, [status]);

  const set = (key) => (e) => {
    const v = e.target.value;
    setValues((prev) => ({ ...prev, [key]: v }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: null } : prev));
  };

  const validate = () => {
    const next = {};
    const email = values.email.trim();
    if (!email) next.email = "Enter the email address you want to sign in with.";
    else if (!EMAIL_RE.test(email))
      next.email = "That isn't a complete email address. Check the @ and the domain.";
    if (!values.password) next.password = "Choose a password of at least 10 characters.";
    else if (values.password.length < 10)
      next.password = "Too short: " + values.password.length + " of 10 characters.";
    if (!values.confirm) next.confirm = "Repeat the password to confirm it.";
    else if (values.confirm !== values.password) next.confirm = "The two passwords don't match.";
    return next;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (status === "submitting") return;
    setFormError(null);
    const next = validate();
    setErrors(next);
    const first = FIELDS.find((f) => next[f.key]);
    if (first) {
      const el = refs.current[first.key];
      if (el) el.focus();
      return;
    }
    setStatus("submitting");
  };

  const busy = status === "submitting";
  const done = status === "done";
  const tenMet = values.password.length >= 10;

  const label = "text-[12px] font-bold uppercase tracking-[0.16em]";
  const rule = { borderColor: brand.primaryColor };

  return (
    <div
      className="min-h-screen w-full"
      style={{
        backgroundColor: brand.backgroundColor,
        color: brand.primaryColor,
        fontFamily: brand.fontBody,
      }}
    >
      <style>{css}</style>

      <div
        className="flex items-baseline justify-between border-b-2 px-6 py-4 lg:px-12"
        style={rule}
      >
        <span className="text-[13px] font-bold uppercase tracking-[0.34em]">{PRODUCT}</span>
        <span
          className="text-[12px] uppercase tracking-[0.16em]"
          style={{ color: brand.neutralColor }}
        >
          Private reading log
        </span>
      </div>

      <div>
        <main className="px-6 py-12 lg:px-12 lg:py-16">
          <div className="mx-auto w-full max-w-[460px] lg:mx-0">
            <h1
              data-wf="b-0-0"
              className="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] lg:text-[38px]"
              style={{ fontFamily: brand.fontHeading }}
            >
              Create your account
            </h1>
            <p
              data-wf="b-1-0"
              className="mt-4 max-w-[46ch] text-[15px] leading-[1.6]"
              style={{ color: brand.neutralColor }}
            >
              Your library is private. Only you can see the books you add.
            </p>

            <form onSubmit={onSubmit} noValidate className="mt-8">
              <div data-wf="b-2-0">
                {formError && !done ? (
                  <div
                    className="sm-in mb-6 flex gap-3 border-2 p-4"
                    role="alert"
                    style={{
                      ...rule,
                      borderLeftWidth: 6,
                      borderLeftColor: brand.accentColor,
                      borderRadius: brand.radius,
                    }}
                  >
                    <AlertCircle className="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true" />
                    <div className="text-[14px] leading-[1.55]">
                      <p className="font-bold">Email already in use</p>
                      <p className="mt-1" style={{ color: brand.neutralColor }}>
                        {formError}
                      </p>
                      <button
                        type="button"
                        className="sm-link mt-2 text-[14px] font-bold underline underline-offset-4"
                        onClick={() => navigate("sign-in")}
                      >
                        Sign in to that account
                      </button>
                    </div>
                  </div>
                ) : null}

                {done ? (
                  <div
                    className="sm-in border-2 p-6"
                    role="status"
                    style={{ ...rule, borderRadius: brand.radius }}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5" aria-hidden="true" />
                      <h2 className="text-[18px] font-bold tracking-[-0.01em]">Account created</h2>
                    </div>
                    <p
                      className="mt-3 text-[14px] leading-[1.6]"
                      style={{ color: brand.neutralColor }}
                    >
                      You're signed in as{" "}
                      <span style={{ color: brand.primaryColor }}>{values.email.trim()}</span>. Your
                      library is empty: the first book you add starts the log.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {FIELDS.map((f) => {
                      const err = errors[f.key];
                      return (
                        <div key={f.key}>
                          <Label htmlFor={"reg-" + f.key} className={label}>
                            {f.label}
                          </Label>
                          <p
                            className="mt-1 text-[13px] leading-[1.5]"
                            style={{ color: brand.neutralColor }}
                          >
                            {f.hint}
                          </p>
                          <Input
                            data-wf={f.wf}
                            id={"reg-" + f.key}
                            ref={(el) => {
                              refs.current[f.key] = el;
                            }}
                            type={f.type}
                            value={values[f.key]}
                            onChange={set(f.key)}
                            autoComplete={f.autoComplete}
                            placeholder={f.placeholder}
                            disabled={busy}
                            aria-invalid={err ? "true" : "false"}
                            aria-describedby={err ? "err-" + f.key : undefined}
                            className={
                              "sm-ctl mt-2 h-11 w-full border-2 bg-transparent px-3 text-[15px] outline-none disabled:opacity-60" +
                              (err ? " border-l-[6px]" : "")
                            }
                            style={{
                              borderColor: brand.primaryColor,
                              borderLeftColor: err ? brand.accentColor : brand.primaryColor,
                              borderRadius: brand.radius,
                              color: brand.primaryColor,
                            }}
                          />
                          {f.key === "password" && !err ? (
                            <p
                              className="mt-2 flex items-center gap-2 text-[13px]"
                              style={{ color: brand.neutralColor }}
                            >
                              {tenMet ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                              <span>
                                At least 10 characters
                                {tenMet
                                  ? " (met)"
                                  : values.password
                                    ? ": " + values.password.length + " so far"
                                    : ""}
                              </span>
                            </p>
                          ) : null}
                          {err ? (
                            <p
                              id={"err-" + f.key}
                              className="sm-in mt-2 flex items-start gap-2 text-[13px] leading-[1.5]"
                            >
                              <AlertCircle
                                className="mt-[2px] h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{err}</span>
                            </p>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div data-wf="b-3-0" className="mt-8">
                {done ? (
                  <Button
                    type="button"
                    onClick={() => navigate("library")}
                    className="sm-ctl h-12 w-full border-2 text-[13px] font-bold uppercase tracking-[0.16em]"
                    style={{
                      backgroundColor: brand.primaryColor,
                      borderColor: brand.primaryColor,
                      color: brand.backgroundColor,
                      borderRadius: brand.radius,
                    }}
                  >
                    Open my library
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={busy}
                    aria-busy={busy ? "true" : "false"}
                    className="sm-ctl h-12 w-full border-2 text-[13px] font-bold uppercase tracking-[0.16em] disabled:cursor-not-allowed disabled:opacity-70"
                    style={{
                      backgroundColor: brand.primaryColor,
                      borderColor: brand.primaryColor,
                      color: brand.backgroundColor,
                      borderRadius: brand.radius,
                    }}
                  >
                    {busy ? "Creating account" : "Create account"}
                  </Button>
                )}
                {busy ? (
                  <div
                    className="mt-2 h-[2px] w-full overflow-hidden"
                    style={{ backgroundColor: "rgba(17,17,17,0.12)" }}
                  >
                    <div
                      className="sm-bar h-full w-1/3"
                      style={{ backgroundColor: brand.accentColor }}
                    />
                  </div>
                ) : null}
                {done ? (
                  <p className="mt-3 text-[13px]" style={{ color: brand.neutralColor }}>
                    Taking you to your library.
                  </p>
                ) : null}
              </div>
            </form>

            <div data-wf="b-4-0" className="mt-8 border-t-2 pt-6" style={rule}>
              <button
                type="button"
                onClick={() => navigate("sign-in")}
                className="sm-link -mx-2 inline-flex min-h-[44px] items-center px-2 text-[14px]"
                style={{ color: brand.neutralColor }}
              >
                Already have an account?{" "}
                <span
                  className="ml-1 font-bold underline underline-offset-4"
                  style={{ color: brand.primaryColor }}
                >
                  Sign in
                </span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
