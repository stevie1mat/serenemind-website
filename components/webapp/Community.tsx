"use client";

import Link from "next/link";
import { StorageNotice } from "./ui";

export const COMMUNITY_ENABLED = process.env.NEXT_PUBLIC_COMMUNITY_ENABLED === "true";

/*
  Community is a separate module. Personal progress never reads or writes it,
  and personal entries are never included in a post. Public participation stays
  off until the sign-in requirement, moderation workflow and separate
  configuration are approved.
*/
export function Community() {
  return (
    <div className="tool-main">
      <StorageNotice />
      <section className="card">
        <p className="eyebrow">Separate community module</p>
        <h2 className="card-title">Support Circle is not enabled yet.</h2>
        <p className="muted">
          Community architecture is still undecided. Before public participation is enabled, we need to
          decide whether an account is required. Personal tools and local progress do not depend on the
          community and never require sign-in.
        </p>
        {COMMUNITY_ENABLED && (
          <p className="notice notice-error" role="alert">
            The community feature flag is on, but public participation is still blocked until sign-in rules,
            moderation and separate storage configuration are approved.
          </p>
        )}
        <div className="summary-box">
          <h3>Planned participation rules</h3>
          <ul className="plain-list small">
            <li>Personal journals, check-ins, goals, fear ladders, coping cards and cycle notes are never posted automatically.</li>
            <li>A community nickname would be separate from personal progress. Personal progress stays on your device.</li>
            <li>Posts are intentionally shared data. Do not include names, contact details or private health information about yourself or others.</li>
            <li>No diagnosis, medication advice, harassment, discrimination or crisis-only posts. Share what helped you, not what someone else must do.</li>
            <li>New posts and comments enter a moderation queue. Moderators can hide content that breaks the rules, and users can report posts.</li>
            <li>People can delete their own posts. If you are in immediate danger, contact local emergency services instead of waiting for a reply.</li>
          </ul>
        </div>
        <div className="summary-box">
          <h3>Moderation controls prepared for a future launch</h3>
          <ul className="plain-list small">
            <li>Server-side sign-in gate and rate limiting (separable from personal tools).</li>
            <li>Pending, approved and hidden states for posts and comments.</li>
            <li>Report, support, bookmark, comment and delete-your-own-post actions.</li>
            <li>Moderator review endpoint protected by a server-side token, never a browser key.</li>
          </ul>
        </div>
        <div className="button-row">
          <Link href="/app" className="btn btn-primary">
            Back to personal tools
          </Link>
          <Link href="/app/life-stage-circles" className="btn btn-secondary">
            Private life-stage reflections
          </Link>
        </div>
      </section>
    </div>
  );
}
