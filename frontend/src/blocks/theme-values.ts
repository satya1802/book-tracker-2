import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  AuthForm: {
    error: "text-xs text-red-600",
    field: "flex flex-col gap-1",
    form: "flex flex-col gap-3",
    input:
      "h-9 w-full px-2 bg-[var(--brand-surface)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] text-sm text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-1",
    label: "text-[11px] font-semibold uppercase tracking-widest text-[var(--brand-fg-muted)]",
    link: "text-xs underline underline-offset-2 text-[var(--brand-fg)] hover:text-[var(--brand-fg-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    notice:
      "mt-3 p-2 border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)] text-xs text-[var(--brand-fg-muted)]",
    root: "w-full max-w-sm mx-auto p-6 bg-[var(--brand-bg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    sso: "flex flex-col gap-2 mt-4 pt-4 border-t-2 border-[var(--brand-primary)]",
    ssoButton:
      "h-9 w-full bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] text-xs font-semibold uppercase tracking-widest hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2",
    submit:
      "h-9 w-full bg-[var(--brand-primary)] text-[var(--brand-bg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] text-xs font-semibold uppercase tracking-widest hover:bg-[var(--brand-hover)] hover:text-[var(--brand-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2",
    title:
      "text-xl font-semibold tracking-tight text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)] mb-4",
  },
  DataForm: {
    actions: "flex items-center justify-end gap-2 pt-3 border-t-2 border-[var(--brand-primary)]",
    checkbox:
      "h-4 w-4 accent-[var(--brand-primary)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-1",
    error: "text-xs text-red-600",
    field: "flex flex-col gap-1",
    input:
      "h-8 w-full px-2 bg-[var(--brand-surface)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] text-sm text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-1",
    label: "text-[11px] font-semibold uppercase tracking-widest text-[var(--brand-fg-muted)]",
    notice:
      "p-2 border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)] text-xs text-[var(--brand-fg-muted)]",
    root: "w-full bg-[var(--brand-bg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] p-4 flex flex-col gap-3 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    select:
      "h-8 w-full px-2 bg-[var(--brand-surface)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] text-sm text-[var(--brand-fg)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-1",
    submit:
      "h-8 px-4 bg-[var(--brand-primary)] text-[var(--brand-bg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] text-xs font-semibold uppercase tracking-widest hover:bg-[var(--brand-hover)] hover:text-[var(--brand-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2",
    textarea:
      "w-full min-h-20 px-2 py-1.5 bg-[var(--brand-surface)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] text-sm text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-1",
  },
  DataList: {
    action:
      "h-7 px-2 bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] text-[11px] font-semibold uppercase tracking-widest hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-1",
    badge:
      "px-1.5 py-0.5 border-2 border-[var(--brand-accent)] rounded-[var(--brand-radius)] text-[10px] font-semibold uppercase tracking-widest text-[var(--brand-accent)]",
    empty: "px-3 py-10 text-center text-sm uppercase tracking-wider text-[var(--brand-fg-muted)]",
    error: "px-3 py-4 text-sm text-red-600",
    image:
      "h-9 w-9 object-cover border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)]",
    item: "flex items-center gap-3 px-3 py-2 hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    itemMeta: "ml-auto text-xs tabular-nums text-[var(--brand-fg-muted)]",
    itemSubtitle: "text-xs text-[var(--brand-fg-muted)]",
    itemTitle:
      "text-sm font-semibold tracking-tight text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)]",
    list: "divide-y divide-[var(--brand-border)] border-t-2 border-[var(--brand-primary)]",
    root: "w-full bg-[var(--brand-bg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    search:
      "h-8 w-full px-2 bg-[var(--brand-surface)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] text-sm text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-1",
    skeleton: "h-9 w-full bg-[var(--brand-hover)] rounded-[var(--brand-radius)] animate-pulse",
  },
  DataTable: {
    cell: "px-3 py-1.5 align-middle text-[var(--brand-fg)] tabular-nums",
    empty: "px-3 py-10 text-center text-sm text-[var(--brand-fg-muted)] uppercase tracking-wider",
    error: "px-3 py-4 text-sm text-red-600 border-b border-[var(--brand-border)]",
    filter:
      "h-8 px-2 bg-[var(--brand-surface)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] text-xs uppercase tracking-wider text-[var(--brand-fg)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-1",
    head: "border-b-2 border-[var(--brand-primary)]",
    headCell:
      "px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-widest text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)]",
    pageButton:
      "h-7 min-w-7 px-2 text-xs uppercase tracking-wider border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] bg-[var(--brand-surface)] text-[var(--brand-fg)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-1 disabled:opacity-40",
    pagination:
      "flex items-center justify-end gap-1 px-3 py-2 border-t-2 border-[var(--brand-primary)]",
    root: "w-full bg-[var(--brand-bg)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    row: "border-b border-[var(--brand-border)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    search:
      "h-8 w-64 px-2 bg-[var(--brand-surface)] border-2 border-[var(--brand-primary)] rounded-[var(--brand-radius)] text-sm text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-1",
    skeleton: "h-4 w-full bg-[var(--brand-hover)] rounded-[var(--brand-radius)] animate-pulse",
    table: "w-full border-collapse text-sm tabular-nums",
    toolbar: "flex items-center gap-2 px-3 py-2 border-b-2 border-[var(--brand-primary)]",
  },
};
