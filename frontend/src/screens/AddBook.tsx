// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataList } from "@/blocks";

const { Button, Input, Label, Select, Empty } = UI;

const { Search, Edit, AlertCircle, CheckCircle } = Icons;

const CATALOG = [
  {
    id: "gb-1",
    title: "Project Hail Mary",
    author: "Andy Weir",
    year: 2021,
    isbn: "9780593135204",
  },
  { id: "gb-2", title: "The Martian", author: "Andy Weir", year: 2014, isbn: "9780804139021" },
  { id: "gb-3", title: "Artemis", author: "Andy Weir", year: 2017, isbn: "9780553448122" },
  { id: "gb-4", title: "Piranesi", author: "Susanna Clarke", year: 2020, isbn: "9781635575637" },
  {
    id: "gb-5",
    title: "The Overstory",
    author: "Richard Powers",
    year: 2018,
    isbn: "9780393635522",
  },
  {
    id: "gb-6",
    title: "Station Eleven",
    author: "Emily St. John Mandel",
    year: 2014,
    isbn: "9780385353304",
  },
  {
    id: "gb-7",
    title: "Klara and the Sun",
    author: "Kazuo Ishiguro",
    year: 2021,
    isbn: "9780571364879",
  },
  { id: "gb-8", title: "Weather", author: "Jenny Offill", year: 2020, isbn: "9780385351102" },
];

const STATUS_OPTIONS = [
  { value: "want_to_read", label: "Want to read" },
  { value: "currently_reading", label: "Currently reading" },
  { value: "finished", label: "Finished" },
];

const BLANK = { title: "", author: "", isbn: "", cover_url: "", status: "want_to_read" };

function Field({ id, label, hint, error, children }) {
  return (
    <div>
      <Label
        htmlFor={id}
        className="block text-xs font-bold uppercase"
        style={{ letterSpacing: "0.14em", color: brand.primaryColor }}
      >
        {label}
      </Label>
      {hint ? (
        <p id={id + "-hint"} className="mt-1 text-xs" style={{ color: brand.neutralColor }}>
          {hint}
        </p>
      ) : null}
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p
          id={id + "-error"}
          className="mt-1.5 flex items-start gap-1.5 text-xs font-semibold"
          style={{ color: brand.primaryColor }}
        >
          <AlertCircle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function Screen() {
  const navigate = useNavigate();
  const [query, setQuery] = React.useState("Andy Weir");
  const [lastQuery, setLastQuery] = React.useState("Andy Weir");
  const [queryError, setQueryError] = React.useState("");
  const [catalogState, setCatalogState] = React.useState("ready");
  const [results, setResults] = React.useState(CATALOG.slice(0, 3));
  const [picked, setPicked] = React.useState(null);
  const [form, setForm] = React.useState(BLANK);
  const [errors, setErrors] = React.useState({});
  const [saved, setSaved] = React.useState(null);
  const timer = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const inputStyle = {
    borderWidth: "2px",
    borderStyle: "solid",
    borderColor: brand.primaryColor,
    borderRadius: brand.radius,
    backgroundColor: brand.backgroundColor,
    color: brand.primaryColor,
  };
  const solid = {
    backgroundColor: brand.primaryColor,
    color: brand.backgroundColor,
    borderRadius: brand.radius,
    borderWidth: "2px",
    borderStyle: "solid",
    borderColor: brand.primaryColor,
  };
  const outline = {
    backgroundColor: brand.backgroundColor,
    color: brand.primaryColor,
    borderRadius: brand.radius,
    borderWidth: "2px",
    borderStyle: "solid",
    borderColor: brand.primaryColor,
  };

  const css =
    ".ob:focus-visible{outline:2px solid " +
    brand.primaryColor +
    ";outline-offset:2px}" +
    ".ob-in{animation:ob-in 160ms ease-out both}" +
    "@keyframes ob-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}" +
    "@media (prefers-reduced-motion:reduce){.ob-in{animation:none}}";

  function runSearch(e) {
    if (e) e.preventDefault();
    const q = query.trim();
    if (!q) {
      setQueryError("Type a title or an ISBN to search.");
      return;
    }
    setQueryError("");
    setLastQuery(q);
    setCatalogState("loading");
    clearTimeout(timer.current);
    timer.current = setTimeout(function () {
      const needle = q.toLowerCase();
      const digits = q.replace(/[^0-9]/g, "");
      const hits = CATALOG.filter(function (b) {
        return (
          b.title.toLowerCase().indexOf(needle) > -1 ||
          b.author.toLowerCase().indexOf(needle) > -1 ||
          (digits.length >= 4 && b.isbn.indexOf(digits) > -1)
        );
      });
      setResults(hits);
      setCatalogState(hits.length ? "ready" : "empty");
    }, 450);
  }

  function pick(item) {
    const book = CATALOG.filter(function (b) {
      return b.id === item.id;
    })[0];
    if (!book) return;
    setPicked(book.id);
    setErrors({});
    setSaved(null);
    setForm({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      cover_url: "https://books.google.com/covers/" + book.isbn + "-L.jpg",
      status: form.status,
    });
  }

  function set(key, value) {
    setForm(Object.assign({}, form, { [key]: value }));
    if (errors[key]) setErrors(Object.assign({}, errors, { [key]: "" }));
  }

  function focusTitle() {
    const el = document.getElementById("book-title");
    if (el) el.focus();
  }

  function saveBook(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      setErrors({ title: "Give the book a title. It is the one detail we cannot save without." });
      focusTitle();
      return;
    }
    setErrors({});
    const label = STATUS_OPTIONS.filter(function (s) {
      return s.value === form.status;
    })[0].label;
    setSaved({ title: form.title.trim(), status: label });
    navigate("book-detail");
  }

  function onCancel() {
    navigate("library");
  }

  const items = results.map(function (b) {
    return {
      id: b.id,
      title: b.title,
      subtitle: b.author,
      meta: b.year + ", ISBN " + b.isbn,
      badge: picked === b.id ? "Selected" : undefined,
    };
  });

  const count =
    catalogState === "loading"
      ? "Asking Google Books"
      : catalogState === "error"
        ? "Lookup unavailable"
        : results.length +
          (results.length === 1 ? " result for " : " results for ") +
          '"' +
          lastQuery +
          '"';

  return (
    <div
      className="min-h-full"
      style={{
        backgroundColor: brand.backgroundColor,
        color: brand.primaryColor,
        fontFamily: brand.fontBody,
      }}
    >
      <style>{css}</style>
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <header
          data-wf="b-0-0"
          className="border-b-2 pb-4"
          style={{ borderColor: brand.primaryColor }}
        >
          <h1
            className="text-[32px] font-bold leading-none tracking-tight"
            style={{ fontFamily: brand.fontHeading }}
          >
            Add a Book
          </h1>
          <p
            className="mt-2 max-w-2xl text-sm leading-relaxed"
            style={{ color: brand.neutralColor }}
          >
            Search the catalog to pre-fill a book, or type the details yourself. Nothing reaches
            your library until you choose Save book.
          </p>
        </header>

        {saved ? (
          <div role="status" className="ob-in mt-4 flex items-start gap-2 p-3" style={solid}>
            <CheckCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-sm">
              "{saved.title}" is in your library, filed under {saved.status}. Opening its page.
            </p>
          </div>
        ) : null}

        <form onSubmit={runSearch} className="mt-6 grid grid-cols-12 gap-3 sm:gap-4">
          <div data-wf="b-1-0" className="col-span-12 sm:col-span-9">
            <Label
              htmlFor="catalog-query"
              className="block text-xs font-bold uppercase"
              style={{ letterSpacing: "0.14em" }}
            >
              Search by title or ISBN
            </Label>
            <div className="relative mt-1.5">
              <Search
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <Input
                id="catalog-query"
                name="catalog-query"
                value={query}
                onChange={function (e) {
                  setQuery(e.target.value);
                  if (queryError) setQueryError("");
                }}
                placeholder="Project Hail Mary or 9780593135204"
                aria-describedby="catalog-query-help"
                aria-invalid={queryError ? "true" : "false"}
                className="ob h-11 w-full pl-9 text-sm tabular-nums"
                style={inputStyle}
              />
            </div>
            <p
              id="catalog-query-help"
              className="mt-1.5 flex items-start gap-1.5 text-xs"
              style={{ color: queryError ? brand.primaryColor : brand.neutralColor }}
            >
              {queryError ? (
                <AlertCircle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
              ) : null}
              {queryError || "A full title, an author, or a 13 digit ISBN all work."}
            </p>
          </div>
          <div className="col-span-12 sm:col-span-3 sm:pt-[26px]">
            <Button
              data-wf="b-1-1"
              type="submit"
              className="ob h-11 w-full text-sm font-bold"
              style={solid}
            >
              Search catalog
            </Button>
          </div>
        </form>

        <section data-wf="b-2-0" className="mt-8" aria-labelledby="catalog-results-h">
          <div
            className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 pb-2"
            style={{ borderColor: brand.primaryColor }}
          >
            <h2
              id="catalog-results-h"
              className="text-xs font-bold uppercase"
              style={{ letterSpacing: "0.18em" }}
            >
              Catalog results
            </h2>
            <span className="text-xs tabular-nums" style={{ color: brand.neutralColor }}>
              {count}
            </span>
          </div>

          {catalogState === "error" ? (
            <div
              className="ob-in mt-4 p-4"
              style={{
                borderWidth: "2px",
                borderStyle: "solid",
                borderColor: brand.primaryColor,
                borderLeftWidth: "8px",
                borderLeftColor: brand.accentColor,
                borderRadius: brand.radius,
              }}
            >
              <p className="flex items-center gap-2 text-sm font-bold">
                <AlertCircle size={16} aria-hidden="true" />
                Catalog lookup is unavailable
              </p>
              <p
                className="mt-1.5 max-w-xl text-sm leading-relaxed"
                style={{ color: brand.neutralColor }}
              >
                Google Books did not answer that request, most likely a rate limit. Your search text
                is kept. Try again, or type the details in by hand below.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={runSearch}
                  className="ob h-10 px-4 text-sm font-bold"
                  style={solid}
                >
                  Try search again
                </Button>
                <Button
                  type="button"
                  onClick={focusTitle}
                  className="ob h-10 px-4 text-sm font-bold"
                  style={outline}
                >
                  Enter details by hand
                </Button>
              </div>
            </div>
          ) : catalogState === "empty" ? null : (
            <div className="mt-4">
              <p className="mb-3 text-xs" style={{ color: brand.neutralColor }}>
                Choose Use these details to copy a result into the form below. You can still change
                every field.
              </p>
              <DataList
                items={items}
                layout="rows"
                state={catalogState === "loading" ? "loading" : "ready"}
                actions={[{ key: "use", label: "Use these details" }]}
                onAction={function (key, item) {
                  pick(item);
                }}
                onItemClick={pick}
                emptyText="No results found."
              />
            </div>
          )}
        </section>

        {catalogState === "empty" ? (
          <div
            data-wf="b-3-0"
            className="ob-in mt-4 p-6"
            style={{
              borderWidth: "2px",
              borderStyle: "solid",
              borderColor: brand.primaryColor,
              borderRadius: brand.radius,
            }}
          >
            <Empty
              title="No results found. Add the book manually instead."
              description={
                'Google Books has nothing for "' +
                lastQuery +
                '". The details form below is ready, so type what you know and save it.'
              }
              action={
                <Button
                  type="button"
                  onClick={focusTitle}
                  className="ob h-10 px-4 text-sm font-bold"
                  style={solid}
                >
                  Enter details by hand
                </Button>
              }
            />
          </div>
        ) : null}

        <form onSubmit={saveBook} noValidate>
          <section data-wf="b-4-0" className="mt-8" aria-labelledby="book-details-h">
            <div className="border-b-2 pb-2" style={{ borderColor: brand.primaryColor }}>
              <h2
                id="book-details-h"
                className="text-xs font-bold uppercase"
                style={{ letterSpacing: "0.18em" }}
              >
                Book details
              </h2>
            </div>

            {picked ? (
              <p
                className="ob-in mt-4 py-2 pl-3 text-xs font-semibold"
                style={{
                  borderLeftWidth: "8px",
                  borderLeftStyle: "solid",
                  borderLeftColor: brand.accentColor,
                }}
              >
                Pre-filled from the Google Books record. Edit anything before you save.
              </p>
            ) : null}

            <div className="mt-4 grid grid-cols-12 gap-4 sm:gap-5">
              <div className="col-span-12 sm:col-span-8">
                <Field id="book-title" label="Title" error={errors.title}>
                  <Input
                    data-wf="i-4-0-0"
                    id="book-title"
                    name="title"
                    value={form.title}
                    onChange={function (e) {
                      set("title", e.target.value);
                    }}
                    aria-required="true"
                    aria-invalid={errors.title ? "true" : "false"}
                    aria-describedby={errors.title ? "book-title-error" : undefined}
                    className="ob h-11 w-full text-sm"
                    style={inputStyle}
                  />
                </Field>
              </div>
              <div className="col-span-12 sm:col-span-4">
                <Field id="book-isbn" label="ISBN" hint="Optional">
                  <Input
                    data-wf="i-4-0-2"
                    id="book-isbn"
                    name="isbn"
                    inputMode="numeric"
                    value={form.isbn}
                    onChange={function (e) {
                      set("isbn", e.target.value);
                    }}
                    className="ob h-11 w-full text-sm tabular-nums"
                    style={inputStyle}
                  />
                </Field>
              </div>
              <div className="col-span-12 sm:col-span-8">
                <Field id="book-author" label="Author" hint="Optional">
                  <Input
                    data-wf="i-4-0-1"
                    id="book-author"
                    name="author"
                    value={form.author}
                    onChange={function (e) {
                      set("author", e.target.value);
                    }}
                    className="ob h-11 w-full text-sm"
                    style={inputStyle}
                  />
                </Field>
              </div>
              <div className="col-span-12 sm:col-span-4">
                <Field id="book-status" label="Reading status" hint="Defaults to Want to read">
                  <Select
                    data-wf="i-4-0-4"
                    id="book-status"
                    name="status"
                    value={form.status}
                    onChange={function (e) {
                      set("status", e.target.value);
                    }}
                    options={STATUS_OPTIONS}
                    className="ob h-11 w-full text-sm"
                    style={inputStyle}
                  />
                </Field>
              </div>
              <div className="col-span-12">
                <Field
                  id="book-cover"
                  label="Cover URL"
                  hint="Optional. A link to the cover image."
                >
                  <Input
                    data-wf="i-4-0-3"
                    id="book-cover"
                    name="cover_url"
                    value={form.cover_url}
                    onChange={function (e) {
                      set("cover_url", e.target.value);
                    }}
                    placeholder="https://books.google.com/covers/..."
                    className="ob h-11 w-full text-sm"
                    style={inputStyle}
                  />
                </Field>
              </div>
            </div>
          </section>

          <div className="mt-6 grid grid-cols-12 gap-3 sm:gap-4">
            <div className="col-span-12 sm:col-span-6">
              <Button
                data-wf="b-5-0"
                type="submit"
                className="ob h-12 w-full text-sm font-bold"
                style={solid}
              >
                Save book
              </Button>
            </div>
            <div className="col-span-12 sm:col-span-6">
              <Button
                data-wf="b-5-1"
                type="button"
                onClick={onCancel}
                className="ob h-12 w-full text-sm font-bold"
                style={outline}
              >
                Cancel
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
