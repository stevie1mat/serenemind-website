"use client";

import Link from "next/link";
import { ArrowUpRight, HeartHandshake, LockKeyhole } from "lucide-react";
import { StorageNotice } from "./ui";

export const COMMUNITY_ENABLED = process.env.NEXT_PUBLIC_COMMUNITY_ENABLED === "true";

// Public participation remains blocked until the separate community is ready.
export function Community() {
  return <div className="tool-main community-page">
    <StorageNotice />
    <section className="community-welcome" aria-labelledby="community-welcome-heading">
      <div className="community-copy">
        <p className="eyebrow">Support Circle</p>
        <h1 id="community-welcome-heading">A little connection.<br/><span>A little understanding.</span></h1>
        <span className="quiet-label">Not open yet</span>
        <p>A space for women to share everyday experiences is still taking shape. Posting and conversations are not available yet.</p>
        <p>For now, make a little room for yourself.</p>
        {COMMUNITY_ENABLED && <p className="notice" role="status">Community participation is not available yet.</p>}
      </div>
      <div className="community-next">
        <div className="community-symbol" aria-hidden="true"><HeartHandshake size={52} strokeWidth={1.3}/></div>
        <h2>What would help today?</h2>
        <Link href="/app/life-stage-circles" className="quiet-action-row"><span><strong>Find words for your experience</strong><small>A private life-stage reflection</small></span><ArrowUpRight size={22} aria-hidden="true"/></Link>
        <Link href="/app/check-in" className="quiet-action-row"><span><strong>Check in with yourself</strong><small>Notice how you feel, in your own time</small></span><ArrowUpRight size={22} aria-hidden="true"/></Link>
        <p className="community-private"><LockKeyhole size={15} aria-hidden="true"/> These reflections stay on your device.</p>
      </div>
    </section>
    <details className="quiet-disclosure">
      <summary>About privacy and the future circle</summary>
      <p>Your journals and personal entries are never posted automatically. Any future sharing would be a separate, intentional action.</p>
      <p>Before opening the circle, participation rules, moderation and sign-in requirements need to be settled. Community is not an emergency or medical advice service.</p>
      <Link href="/privacy" className="text-link-inline">Read our privacy approach →</Link>
    </details>
  </div>;
}
