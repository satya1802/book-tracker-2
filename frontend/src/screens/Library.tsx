// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.

import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const { Button, Label, Select, Empty } = UI;

const { Plus, Check, X, AlertCircle } = Icons;

const OWNER_EMAIL = "satya.ganaraju@quorq.ai";
const STATUSES = ["Want to read", "Currently reading", "Finished"];
const RATING_OPTIONS = [
  { value: "", label: "Not rated" },
  { value: "1", label: "1 / 5" },
  { value: "2", label: "2 / 5" },
  { value: "3", label: "3 / 5" },
  { value: "4", label: "4 / 5" },
  { value: "5", label: "5 / 5" },
];

const LIBRARY = [
  {
    id: "b-104",
    wf: "i-2-0-0",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    status: "Finished",
    rating: 5,
    added: "2 Dec 2026",
    note: "Read it aloud with Mira, four chapters a night. The riddles still land.",
  },
  {
    id: "b-109",
    wf: "i-2-0-1",
    title: "Project Hail Mary",
    author: "Andy Weir",
    status: "Currently reading",
    rating: null,
    added: "7 Dec 2026",
    note: "Halfway. The science holds up better than I expected it to.",
  },
  {
    id: "b-112",
    wf: "i-2-0-2",
    title: "Normal People",
    author: "Sally Rooney",
    status: "Want to read",
    rating: null,
    added: "9 Dec 2026",
    note: "",
  },
  {
    id: "b-097",
    wf: "i-2-0-3",
    title: "Dune",
    author: "Frank Herbert",
    status: "Finished",
    rating: 4,
    added: "14 Nov 2026",
    note: "Second read. The politics are sharper than the desert.",
  },
  {
    id: "b-115",
    wf: "i-2-0-4",
    title: "Piranesi",
    author: "Susanna Clarke",
    status: "Want to read",
    rating: null,
    added: "10 Dec 2026",
    note: "",
  },
  {
    id: "b-101",
    wf: "i-2-0-5",
    title: "Klara and the Sun",
    author: "Kazuo Ishiguro",
    status: "Finished",
    rating: 3,
    added: "21 Nov 2026",
    note: "Quiet and sad. The last thirty pages felt rushed.",
  },
  {
    id: "b-118",
    title: "The Bee Sting",
    author: "Paul Murray",
    status: "Currently reading",
    rating: null,
    added: "5 Dec 2026",
    note: "Page 240. The section without punctuation took a chapter to settle into.",
  },
  {
    id: "b-093",
    title: "Trust",
    author: "Hernan Diaz",
    status: "Finished",
    rating: 4,
    added: "3 Nov 2026",
    note: "Four accounts of one fortune, and only one of them is honest.",
  },
];

export default function Screen() {
  const navigate = useNavigate();
  const [books, setBooks] = React.useState(LIBRARY);
  const [filter, setFilter] = React.useState("All");
  const [loadState, setLoadState] = React.useState("loading");
  const [toast, setToast] = React.useState(null);

  React.useEffect(() => {
    const t = setTimeout(() => setLoadState("ready"), 550);
    return () => clearTimeout(t);
  }, []);

  React.useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const ink = brand.primaryColor;
  const quiet = brand.neutralColor;
  const accent = brand.accentColor;

  const countFor = (s) => books.filter((b) => b.status === s).length;
  const shown = filter === "All" ? books : books.filter((b) => b.status === filter);
  const reading = countFor("Currently reading");

  const changeStatus = (book, status) => {
    setBooks((list) => list.map((b) => (b.id === book.id ? { ...b, status } : b)));
    setToast(book.title + " moved to " + status.toLowerCase() + ".");
  };

  const changeRating = (book, value) => {
    const rating = value === "" ? null : Number(value);
    setBooks((list) => list.map((b) => (b.id === book.id ? { ...b, rating } : b)));
    setToast(
      rating
        ? book.title + " rated " + rating + " out of 5."
        : "Rating cleared for " + book.title + ".",
    );
  };

  const chip = (active) => ({
    backgroundColor: active ? ink : brand.backgroundColor,
    color: active ? brand.backgroundColor : ink,
    borderColor: ink,
    borderRadius: brand.radius,
  });

  const FILTERS = [
    { key: "All", label: "All", wf: "i-1-0-0", n: books.length },
    { key: "Want to read", label: "Want to read", wf: "i-1-0-1", n: countFor("Want to read") },
    {
      key: "Currently reading",
      label: "Currently reading",
      wf: "i-1-0-2",
      n: countFor("Currently reading"),
    },
    { key: "Finished", label: "Finished", wf: "i-1-0-3", n: countFor("Finished") },
  ];

  return (
    <div
      className="px-4 py-6 sm:px-6 lg:px-8"
      style={{
        fontFamily: brand.fontBody,
        color: ink,
        backgroundColor: brand.backgroundColor,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      <style>{`
        @keyframes libIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @keyframes libFade { from { opacity: .35 } 50% { opacity: 1 } to { opacity: .35 } }
        .lib-in { animation: libIn 170ms ease-out both; }
        .lib-skel { animation: libFade 1.3s ease-in-out infinite; }
        .lib-f:focus-visible { outline: 2px solid ${ink}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { .lib-in, .lib-skel { animation: none; } }
      `}</style>

      {/* Row 1 */}
      <header className="grid gap-4 lg:grid-cols-12 lg:items-start">
        <div data-wf="b-0-0" className="lg:col-span-6">
          <h1
            className="text-[32px] font-bold leading-none tracking-[-0.02em]"
            style={{ fontFamily: brand.fontHeading }}
          >
            My Library
          </h1>
          <p className="mt-2 text-sm" style={{ color: quiet }}>
            {books.length} books, {reading} currently reading. Private to {OWNER_EMAIL}.
          </p>
        </div>
        <div data-wf="b-0-1" className="lg:col-span-3 lg:flex lg:justify-end">
          <Button
            className="lib-f flex w-full min-h-[44px] items-center justify-center gap-2 px-5 text-sm font-bold sm:w-auto"
            style={{
              backgroundColor: ink,
              color: brand.backgroundColor,
              borderRadius: brand.radius,
              border: "2px solid " + ink,
            }}
            onClick={() => navigate("add-book")}
          >
            <Plus size={16} aria-hidden="true" /> Add a book
          </Button>
        </div>
        <div data-wf="b-0-2" className="lg:col-span-3 lg:flex lg:flex-col lg:items-end">
          <Button
            className="lib-f w-full min-h-[44px] px-5 text-sm font-bold sm:w-auto"
            style={{
              backgroundColor: brand.backgroundColor,
              color: ink,
              border: "2px solid " + ink,
              borderRadius: brand.radius,
            }}
            onClick={() => navigate("sign-in")}
          >
            Sign out
          </Button>
          <p className="mt-2 text-xs lg:text-right" style={{ color: quiet }}>
            Signed in 41 minutes ago. Sessions end after 30 minutes idle.
          </p>
        </div>
      </header>

      {/* Row 2 */}
      <section
        data-wf="b-1-0"
        aria-labelledby="status-filter-heading"
        className="mt-6 flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between"
        style={{ borderTop: "2px solid " + ink, borderBottom: "2px solid " + ink }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <h2
            id="status-filter-heading"
            className="text-[11px] font-bold uppercase tracking-[0.18em]"
            style={{ color: quiet }}
          >
            Reading status
          </h2>
          <div
            role="group"
            aria-labelledby="status-filter-heading"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                data-wf={f.wf}
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
                className="lib-f min-h-[44px] border-2 px-4 text-sm font-bold transition-colors duration-150"
                style={chip(filter === f.key)}
              >
                {f.label} <span className="font-normal opacity-70">({f.n})</span>
              </button>
            ))}
            <button
              type="button"
              data-wf="i-1-0-4"
              onClick={() => setFilter("All")}
              disabled={filter === "All"}
              className="lib-f flex min-h-[44px] items-center gap-1.5 border-2 px-3 text-sm transition-opacity duration-150 disabled:cursor-not-allowed disabled:opacity-35"
              style={{
                borderColor: quiet,
                color: quiet,
                borderRadius: brand.radius,
                backgroundColor: brand.backgroundColor,
              }}
            >
              <X size={14} aria-hidden="true" /> Clear filter
            </button>
          </div>
        </div>
        <p className="text-sm" style={{ color: quiet }}>
          Showing {shown.length} of {books.length}
        </p>
      </section>

      {/* Row 3 */}
      {loadState === "loading" && (
        <div data-wf="b-2-0" className="mt-6">
          <p className="sr-only" role="status">
            Loading your library.
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <li
                key={i}
                className="lib-skel border-2 p-4"
                style={{
                  borderColor: quiet,
                  borderRadius: brand.radius,
                  animationDelay: i * 90 + "ms",
                }}
              >
                <div className="flex gap-4">
                  <div className="h-20 w-14 shrink-0" style={{ backgroundColor: "#ededed" }} />
                  <div className="flex-1 space-y-2 pt-1">
                    <div className="h-4 w-4/5" style={{ backgroundColor: "#ededed" }} />
                    <div className="h-3 w-2/5" style={{ backgroundColor: "#f3f3f3" }} />
                  </div>
                </div>
                <div className="mt-4 h-9 w-full" style={{ backgroundColor: "#f3f3f3" }} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {loadState === "error" && (
        <div
          data-wf="b-2-0"
          className="mt-6 border-2 p-8 text-center"
          style={{ borderColor: accent, borderRadius: brand.radius }}
        >
          <AlertCircle size={20} aria-hidden="true" className="mx-auto" />
          <h2 className="mt-3 text-lg font-bold">Your library did not load</h2>
          <p className="mx-auto mt-2 max-w-md text-sm" style={{ color: quiet }}>
            The connection dropped before your books came back. Nothing was changed, and no one else
            can see this library.
          </p>
          <Button
            className="lib-f mt-4 min-h-[44px] px-5 text-sm font-bold"
            style={{
              backgroundColor: ink,
              color: brand.backgroundColor,
              borderRadius: brand.radius,
              border: "2px solid " + ink,
            }}
            onClick={() => {
              setLoadState("loading");
              setTimeout(() => setLoadState("ready"), 500);
            }}
          >
            Load again
          </Button>
        </div>
      )}

      {loadState === "ready" && shown.length > 0 && (
        <ul data-wf="b-2-0" className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((b, i) => (
            <li
              key={filter + b.id}
              className="lib-in flex flex-col border-2 p-4"
              style={{
                borderColor: ink,
                borderRadius: brand.radius,
                animationDelay: Math.min(i, 7) * 35 + "ms",
              }}
            >
              <div className="flex gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-20 w-14 shrink-0 overflow-hidden border-2"
                  style={{ borderColor: ink }}
                >
                  <div
                    className="w-[6px] shrink-0"
                    style={{ backgroundColor: b.status === "Currently reading" ? accent : ink }}
                  />
                  <div className="flex flex-1 flex-col justify-between overflow-hidden p-1">
                    <span
                      className="truncate text-[9px] uppercase tracking-[0.12em]"
                      style={{ color: quiet }}
                    >
                      {b.author.split(" ").slice(-1)[0]}
                    </span>
                    <span className="text-[10px] font-bold leading-[1.15]" style={{ color: ink }}>
                      {b.title}
                    </span>
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <h3
                    className="text-base font-bold leading-tight tracking-[-0.01em]"
                    style={{ fontFamily: brand.fontHeading }}
                  >
                    <button
                      type="button"
                      data-wf={b.wf}
                      onClick={() => navigate("book-detail")}
                      className="lib-f text-left underline-offset-[3px] hover:underline"
                      style={{ color: ink }}
                    >
                      {b.title}
                    </button>
                  </h3>
                  <p className="mt-1 text-sm" style={{ color: quiet }}>
                    {b.author}
                  </p>
                  <p className="mt-1 text-xs" style={{ color: quiet }}>
                    Added {b.added}
                  </p>
                </div>
              </div>

              {b.note ? (
                <p
                  className="mt-3 line-clamp-2 border-l-2 pl-3 text-sm italic"
                  style={{ borderColor: accent, color: ink }}
                >
                  {b.note}
                </p>
              ) : (
                <p className="mt-3 text-sm" style={{ color: quiet }}>
                  No note yet.
                </p>
              )}

              <div
                className="mt-4 grid grid-cols-2 gap-3 pt-3"
                style={{ borderTop: "2px solid " + ink }}
              >
                <div>
                  <Label
                    htmlFor={"status-" + b.id}
                    className="block text-[10px] font-bold uppercase tracking-[0.16em]"
                    style={{ color: quiet }}
                  >
                    Status
                  </Label>
                  <Select
                    id={"status-" + b.id}
                    className="lib-f mt-1 w-full min-h-[44px] border-2 text-sm"
                    style={{
                      borderColor: ink,
                      borderRadius: brand.radius,
                      color: ink,
                      backgroundColor: brand.backgroundColor,
                    }}
                    value={b.status}
                    onChange={(e) => changeStatus(b, e.target.value)}
                    options={STATUSES.map((s) => ({ value: s, label: s }))}
                  />
                </div>
                <div>
                  <Label
                    htmlFor={"rating-" + b.id}
                    className="block text-[10px] font-bold uppercase tracking-[0.16em]"
                    style={{ color: quiet }}
                  >
                    My rating
                  </Label>
                  <Select
                    id={"rating-" + b.id}
                    className="lib-f mt-1 w-full min-h-[44px] border-2 text-sm"
                    style={{
                      borderColor: ink,
                      borderRadius: brand.radius,
                      color: ink,
                      backgroundColor: brand.backgroundColor,
                    }}
                    value={b.rating === null ? "" : String(b.rating)}
                    onChange={(e) => changeRating(b, e.target.value)}
                    options={RATING_OPTIONS}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Row 4 */}
      {loadState === "ready" && shown.length === 0 && (
        <div
          data-wf="b-3-0"
          className="mt-6 border-2 px-6 py-12"
          style={{ borderColor: ink, borderRadius: brand.radius }}
        >
          {books.length === 0 ? (
            <Empty
              title="No books yet"
              description="Add your first book and it will sit here. Only you can see this library."
              action={
                <Button
                  className="lib-f min-h-[44px] px-5 text-sm font-bold"
                  style={{
                    backgroundColor: ink,
                    color: brand.backgroundColor,
                    borderRadius: brand.radius,
                    border: "2px solid " + ink,
                  }}
                  onClick={() => navigate("add-book")}
                >
                  Add a book
                </Button>
              }
            />
          ) : (
            <Empty
              title={"Nothing marked " + filter.toLowerCase()}
              description={
                "None of your " +
                books.length +
                " books carry that status right now. Change a book's status, or clear the filter to see them all."
              }
              action={
                <Button
                  className="lib-f min-h-[44px] px-5 text-sm font-bold"
                  style={{
                    backgroundColor: brand.backgroundColor,
                    color: ink,
                    border: "2px solid " + ink,
                    borderRadius: brand.radius,
                  }}
                  onClick={() => setFilter("All")}
                >
                  Clear filter
                </Button>
              }
            />
          )}
        </div>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="lib-in fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 border-2 px-4 py-3 text-sm"
          style={{
            borderColor: ink,
            backgroundColor: brand.backgroundColor,
            borderRadius: brand.radius,
            color: ink,
          }}
        >
          <Check size={16} aria-hidden="true" /> {toast}
        </div>
      )}
    </div>
  );
}
