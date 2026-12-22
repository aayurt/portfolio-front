import Link from "next/link";

import type { Post as PostType, Tenant } from "../../../payload-types";
import { formatDate } from "@/utils/formatDate";
import { getNoteKind, isResearchNote } from "@/utils/noteKind";
import styles from "./ResearchFeed.module.scss";

interface ResearchFeedProps {
  posts: PostType[];
  tenant?: Tenant | null;
  /** Set to false when the surrounding page already labels the list. */
  showLabel?: boolean;
}

/**
 * Plain, CMS-backed list of notes. Research notes are distinguished from
 * engineering write-ups by slug, and every item is framed as a self-published
 * note rather than a publication. No invented categories, read times, or
 * citation exports.
 */
export const ResearchFeed: React.FC<ResearchFeedProps> = ({ posts, tenant, showLabel = true }) => {
  const authorName = tenant?.name || "Aayurt Shrestha";
  const ordered = [...posts].sort(
    (a, b) =>
      new Date(b.publishedAt || b.createdAt || 0).getTime() -
      new Date(a.publishedAt || a.createdAt || 0).getTime(),
  );

  if (ordered.length === 0) {
    return (
      <div className={styles.container}>
        <p className={styles.feedAbstract}>No notes have been published yet.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {showLabel && (
        <div className={styles.filterBar}>
          <span className={styles.filterPill}>Notes ({ordered.length})</span>
        </div>
      )}

      <div className={styles.feed}>
        {ordered.map((post) => {
          const postSlug = post.slug || "";
          if (!postSlug) return null;

          const summary =
            post.meta?.description ||
            "A self-published working note. See the note for scope and any limitations.";
          const dateLabel = post.publishedAt
            ? formatDate(post.publishedAt, false).toUpperCase()
            : "RECENT";

          return (
            <Link key={postSlug} href={`/blog/${postSlug}`} className={styles.feedItem}>
              <div className={styles.feedHeader}>
                <span className={styles.feedCategory}>{getNoteKind(postSlug)}</span>
                <span className={styles.feedDate}>{dateLabel}</span>
              </div>

              <h3 className={styles.feedTitle}>{post.title || "Untitled note"}</h3>
              <p className={styles.feedAbstract}>{summary}</p>

              <div className={styles.feedFooter}>
                <span className={styles.feedAuthor}>
                  {authorName} · Self-published{" "}
                  {isResearchNote(postSlug)
                    ? "research note · Not peer reviewed"
                    : "engineering note"}
                </span>
                <span className={styles.feedAction}>Read note →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
