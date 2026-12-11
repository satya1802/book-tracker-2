// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.

import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const { Button, Input, Textarea, Label } = UI;

const { Check, Trash, ArrowLeft, AlertCircle, CheckCircle } = Icons;

const BOOK = {
  id: "bk_7741",
  title: "Project Hail Mary",
  author: "Andy Weir",
  isbn: "9780593135204",
  cover_url: "https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg",
  status: "currently_reading",
  rating: 4,
  note: "Halfway in. Rocky is the reason I keep picking this up on the train. The science holds together better than I expected.",
  created_at: "3 Nov 2026",
  updated_at: "9 Dec 2026",
};

const STATUSES = [
  { key: "want_to_read", label: "Want to read" },
  { key: "currently_reading", label: "Currently reading" },
  { key: "finished", label: "Finished" },
];

const LBL = "block text-[11px] font-bold uppercase tracking-[0.16em]";
const NOTE_MAX = 280;

export default function Screen() {
  const navigate = useNavigate();
  const ink = brand.primaryColor;
  const quiet = brand.neutralColor;
  const accent = brand.accentColor;

  const [form, setForm] = React.useState({
    title: BOOK.title,
    author: BOOK.author,
    isbn: BOOK.isbn,
    cover_url: BOOK.cover_url,
  });
  const [status, setStatus] = React.useState(BOOK.status);
  const [rating, setRating] = React.useState(BOOK.rating);
  const [note, setNote] = React.useState(BOOK.note);
  const [saved, setSaved] = React.useState({
    ...form,
    status: BOOK.status,
    rating: BOOK.rating,
    note: BOOK.note,
  });
  const [errors, setErrors] = React.useState({});
  const [phase, setPhase] = React.useState("idle"); // idle | saving | saved | error
  const [updatedAt, setUpdatedAt] = React.useState(BOOK.updated_at);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [coverFailed, setCoverFailed] = React.useState(false);

  const timer = React.useRef(null);
  const cancelRef = React.useRef(null);
  const removeRef = React.useRef(null);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  React.useEffect(() => {
    if (confirmOpen && cancelRef.current) cancelRef.current.focus();
  }, [confirmOpen]);

  const current = { ...form, status, rating, note };
  const dirty = JSON.stringify(current) !== JSON.stringify(saved);

  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    if (phase === "saved") setPhase("idle");
  };

  const save = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.title.trim()) next.title = "A book needs a title. Add one to save your changes.";
    const digits = form.isbn.replace(/[^0-9Xx]/g, "");
    if (form.isbn.trim() && digits.length !== 10 && digits.length !== 13)
      next.isbn = "An ISBN has 10 or 13 characters. Hyphens are fine, or leave it empty.";
    setErrors(next);
    if (Object.keys(next).length) {
      setPhase("error");
      return;
    }
    setPhase("saving");
    timer.current = setTimeout(() => {
      setSaved(current);
      setUpdatedAt("11 Dec 2026");
      setPhase("saved");
    }, 650);
  };

  const closeConfirm = () => {
    setConfirmOpen(false);
    if (removeRef.current) removeRef.current.focus();
  };

  const field = (key, label, hint, extra) => (
    <div>
      <Label htmlFor={"f-" + key} className={LBL} style={{ color: ink }}>
        {label}
      </Label>
      {hint ? (
        <p className="mt-1 text-[12px]" style={{ color: quiet }}>
          {hint}
        </p>
      ) : null}
      <Input
        id={"f-" + key}
        data-wf={extra}
        value={form[key]}
        onChange={set(key)}
        aria-invalid={errors[key] ? "true" : undefined}
        aria-describedby={errors[key] ? "e-" + key : undefined}
        className="mt-2 h-11 w-full rounded-[2px] border-2 bg-white px-3 text-[15px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          borderColor: errors[key] ? accent : ink,
          color: ink,
          outlineColor: ink,
          fontVariantNumeric: "tabular-nums",
        }}
      />
      {errors[key] ? (
        <p
          id={"e-" + key}
          className="mt-2 flex items-start gap-2 text-[13px] font-medium"
          style={{ color: ink }}
        >
          <AlertCircle size={14} aria-hidden="true" className="mt-[2px] shrink-0" />
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  return (
    <div
      className="mx-auto max-w-5xl px-4 py-6 sm:px-6"
      style={{ fontFamily: brand.fontBody, color: ink, backgroundColor: brand.backgroundColor }}
    >
      <style>{`
        @keyframes bt-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .bt-in { animation: bt-in 160ms ease-out both; }
        @media (prefers-reduced-motion: reduce) { .bt-in { animation: none; } }
      `}</style>

      {/* Row 1 */}
      <div className="grid grid-cols-12 items-start gap-x-6 gap-y-3">
        <div className="col-span-12 sm:col-span-2">
          <Button
            data-wf="b-0-0"
            variant="ghost"
            onClick={() => navigate("library")}
            className="inline-flex h-11 items-center gap-2 rounded-[2px] px-2 text-[13px] font-bold uppercase tracking-[0.12em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: ink, outlineColor: ink }}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Library
          </Button>
        </div>
        <div className="col-span-12 sm:col-span-10">
          <h1
            data-wf="b-0-1"
            className="text-[30px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[38px]"
            style={{ fontFamily: brand.fontHeading }}
          >
            {form.title.trim() || "Untitled book"}
          </h1>
          <p className="mt-2 text-[13px]" style={{ color: quiet }}>
            {(form.author.trim() || "Author not set") + " · Private to your account"}
          </p>
        </div>
      </div>

      <div className="mt-5 h-[2px] w-full" style={{ backgroundColor: ink }} />

      <form onSubmit={save}>
        {/* Row 2 */}
        <div className="mt-6 grid grid-cols-12 gap-x-6 gap-y-8">
          <section data-wf="b-1-0" className="col-span-12 sm:col-span-5 md:col-span-4">
            <h2 className={LBL}>Cover</h2>
            <div className="mt-3 w-full border-2" style={{ borderColor: ink }}>
              {form.cover_url.trim() && !coverFailed ? (
                <img
                  src={form.cover_url}
                  alt={"Cover of " + (form.title.trim() || "this book")}
                  onError={() => setCoverFailed(true)}
                  className="block aspect-[2/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] w-full flex-col justify-between p-4">
                  <p
                    className="text-[10px] font-bold uppercase tracking-[0.2em]"
                    style={{ color: quiet }}
                  >
                    No cover loaded
                  </p>
                  <div>
                    <p
                      className="text-[20px] font-bold leading-tight tracking-[-0.02em]"
                      style={{ fontFamily: brand.fontHeading }}
                    >
                      {form.title.trim() || "Untitled"}
                    </p>
                    <div className="my-3 h-[2px] w-10" style={{ backgroundColor: accent }} />
                    <p className="text-[13px]" style={{ color: quiet }}>
                      {form.author.trim() || "Author unknown"}
                    </p>
                  </div>
                  <p className="text-[11px] leading-snug" style={{ color: quiet }}>
                    Paste a cover URL on the right and save to show the real jacket.
                  </p>
                </div>
              )}
            </div>
          </section>

          <section data-wf="b-1-1" className="col-span-12 sm:col-span-7 md:col-span-8">
            <h2 className={LBL}>Book details</h2>
            <div className="mt-3 space-y-5 border-2 p-4 sm:p-5" style={{ borderColor: ink }}>
              {field("title", "Title", null, "i-1-1-0")}
              {field("author", "Author", null, "i-1-1-1")}
              <div className="grid gap-5 md:grid-cols-2">
                {field("isbn", "ISBN", "10 or 13 characters, or leave empty.", "i-1-1-2")}
                {field("cover_url", "Cover URL", "A direct link to a jacket image.", "i-1-1-3")}
              </div>
            </div>
          </section>
        </div>

        {/* Row 3 */}
        <section data-wf="b-2-0" className="mt-8">
          <h2 className={LBL}>My reading</h2>
          <div className="mt-3 border-2 p-4 sm:p-5" style={{ borderColor: ink }}>
            <div role="group" aria-labelledby="status-lbl">
              <span id="status-lbl" className={LBL}>
                Reading status
              </span>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                {STATUSES.map((s) => {
                  const on = status === s.key;
                  return (
                    <button
                      key={s.key}
                      type="button"
                      data-wf={s.key === "want_to_read" ? "i-2-0-0" : undefined}
                      aria-pressed={on}
                      onClick={() => {
                        setStatus(s.key);
                        if (phase === "saved") setPhase("idle");
                      }}
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[2px] border-2 px-4 text-[13px] font-bold uppercase tracking-[0.1em] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        borderColor: ink,
                        backgroundColor: on ? ink : "transparent",
                        color: on ? brand.backgroundColor : ink,
                        outlineColor: ink,
                      }}
                    >
                      {on ? <Check size={14} aria-hidden="true" /> : null}
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="my-5 h-[2px] w-full" style={{ backgroundColor: ink, opacity: 0.12 }} />

            <div role="group" aria-labelledby="rating-lbl">
              <span id="rating-lbl" className={LBL}>
                Rating
              </span>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <div className="flex gap-1" data-wf="i-2-0-1">
                  {[1, 2, 3, 4, 5].map((n) => {
                    const on = rating >= n;
                    return (
                      <button
                        key={n}
                        type="button"
                        aria-label={"Rate " + n + " out of 5"}
                        aria-pressed={rating === n}
                        onClick={() => {
                          setRating(n);
                          if (phase === "saved") setPhase("idle");
                        }}
                        className="flex h-11 w-11 items-center justify-center rounded-[2px] border-2 text-[13px] font-bold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                        style={{
                          borderColor: ink,
                          backgroundColor: on ? ink : "transparent",
                          color: on ? brand.backgroundColor : ink,
                          outlineColor: ink,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>
                <p
                  className="text-[13px]"
                  style={{ color: quiet, fontVariantNumeric: "tabular-nums" }}
                >
                  {rating ? rating + " of 5" : "Not rated yet"}
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  disabled={!rating}
                  onClick={() => {
                    setRating(0);
                    if (phase === "saved") setPhase("idle");
                  }}
                  className="h-11 rounded-[2px] px-3 text-[13px] font-bold uppercase tracking-[0.1em] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ color: ink, outlineColor: ink }}
                >
                  Clear rating
                </Button>
              </div>
            </div>

            <div className="my-5 h-[2px] w-full" style={{ backgroundColor: ink, opacity: 0.12 }} />

            <div>
              <Label htmlFor="f-note" className={LBL} style={{ color: ink }}>
                Note or review
              </Label>
              <p className="mt-1 text-[12px]" style={{ color: quiet }}>
                Kept private to your account. Clear it to delete the note.
              </p>
              <Textarea
                id="f-note"
                data-wf="i-2-0-2"
                rows={4}
                maxLength={NOTE_MAX}
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  if (phase === "saved") setPhase("idle");
                }}
                className="mt-2 w-full rounded-[2px] border-2 bg-white p-3 text-[15px] leading-relaxed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ borderColor: ink, color: ink, outlineColor: ink }}
              />
              <p
                className="mt-2 text-right text-[12px]"
                style={{ color: quiet, fontVariantNumeric: "tabular-nums" }}
              >
                {note.length} / {NOTE_MAX}
              </p>
            </div>
          </div>
        </section>

        {/* Row 4 */}
        <p
          data-wf="b-3-0"
          className="mt-6 text-[12px]"
          style={{ color: quiet, fontVariantNumeric: "tabular-nums" }}
        >
          {"Added " + BOOK.created_at + " · Last updated " + updatedAt}
        </p>

        {phase === "error" ? (
          <p
            className="bt-in mt-4 flex items-start gap-2 border-2 p-3 text-[14px] font-medium"
            style={{ borderColor: accent }}
          >
            <AlertCircle size={16} aria-hidden="true" className="mt-[2px] shrink-0" />
            Nothing was saved. Fix the fields marked below the labels, then press Save changes
            again. Your typing is still here.
          </p>
        ) : null}
        {phase === "saved" ? (
          <p
            role="status"
            className="bt-in mt-4 flex items-start gap-2 border-2 p-3 text-[14px] font-medium"
            style={{ borderColor: ink }}
          >
            <CheckCircle size={16} aria-hidden="true" className="mt-[2px] shrink-0" />
            Changes saved. Only you can see this book.
          </p>
        ) : null}
        {dirty && phase !== "saving" ? (
          <p className="mt-4 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em]">
            <span
              aria-hidden="true"
              className="inline-block h-3 w-3"
              style={{ backgroundColor: accent }}
            />
            Unsaved changes
          </p>
        ) : null}

        {/* Row 5 */}
        <div className="mt-4 grid grid-cols-12 gap-3">
          <div className="col-span-12 sm:col-span-6">
            <Button
              type="submit"
              data-wf="b-4-0"
              disabled={phase === "saving" || (!dirty && phase !== "error")}
              className="h-12 w-full rounded-[2px] border-2 text-[14px] font-bold uppercase tracking-[0.12em] transition-opacity duration-150 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: ink,
                borderColor: ink,
                color: brand.backgroundColor,
                outlineColor: ink,
              }}
            >
              {phase === "saving" ? "Saving…" : "Save changes"}
            </Button>
          </div>
          <div className="col-span-12 sm:col-span-6">
            <Button
              type="button"
              data-wf="b-4-1"
              ref={removeRef}
              variant="secondary"
              onClick={() => setConfirmOpen(true)}
              className="h-12 w-full rounded-[2px] border-2 bg-white text-[14px] font-bold uppercase tracking-[0.12em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ borderColor: ink, color: ink, outlineColor: ink }}
            >
              <Trash size={15} aria-hidden="true" className="mr-2 inline" />
              Remove book
            </Button>
          </div>
        </div>
      </form>

      {/* Row 6 */}
      {confirmOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
          style={{ backgroundColor: "rgba(17,17,17,0.45)" }}
          onKeyDown={(e) => {
            if (e.key === "Escape") closeConfirm();
          }}
        >
          <div
            data-wf="b-5-0"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="rm-title"
            aria-describedby="rm-desc"
            className="bt-in w-full max-w-md rounded-[2px] border-2 bg-white p-5 shadow-2xl"
            style={{ borderColor: ink }}
          >
            <h2
              id="rm-title"
              className="text-[20px] font-bold tracking-[-0.01em]"
              style={{ fontFamily: brand.fontHeading }}
            >
              Remove this book?
            </h2>
            <p id="rm-desc" className="mt-2 text-[14px] leading-relaxed" style={{ color: quiet }}>
              {"“" +
                (form.title.trim() || "This book") +
                "” will leave your library. Its status, rating and note will be deleted. This cannot be undone."}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Button
                type="button"
                data-wf="i-5-0-0"
                ref={cancelRef}
                variant="secondary"
                onClick={closeConfirm}
                className="h-11 rounded-[2px] border-2 bg-white px-5 text-[13px] font-bold uppercase tracking-[0.12em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ borderColor: ink, color: ink, outlineColor: ink }}
              >
                Cancel
              </Button>
              <Button
                type="button"
                data-wf="i-5-0-1"
                onClick={() => navigate("library")}
                className="h-11 rounded-[2px] border-2 px-5 text-[13px] font-bold uppercase tracking-[0.12em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: ink,
                  borderColor: ink,
                  color: brand.backgroundColor,
                  outlineColor: ink,
                }}
              >
                Remove book
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
