/**
 * Placeholders are TODO_ tokens (an upper-case name after "TODO_") standing in for facts that
 * haven't been supplied. They must never be published: components render a field only
 * when it is filled, and JSON-LD drops placeholder values (src/seo.ts).
 */
export const isPlaceholder = (value: unknown): boolean =>
  typeof value === "string" && /TODO_[A-Z0-9_]+/.test(value);

/** A real, supplied value (non-empty and not a TODO_ placeholder). */
export const isFilled = (value: string | undefined | null): value is string =>
  typeof value === "string" && value.trim() !== "" && !isPlaceholder(value);
