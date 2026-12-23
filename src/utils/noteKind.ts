/**
 * The two CMS entries that are independent research notes rather than
 * engineering write-ups. Keep this list in sync with the notes linked from
 * /research and /academic.
 */
export const RESEARCH_NOTE_SLUGS = [
  "autonomy-in-the-clinic-the-research-frontier-of-agentic-ai",
  "reliable-agentic-software-engineering",
] as const;

export type NoteKind = "Research note" | "Engineering note";

export function isResearchNote(slug?: string | null): boolean {
  return !!slug && (RESEARCH_NOTE_SLUGS as readonly string[]).includes(slug);
}

export function getNoteKind(slug?: string | null): NoteKind {
  return isResearchNote(slug) ? "Research note" : "Engineering note";
}
