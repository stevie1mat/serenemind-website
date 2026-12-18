import Link from "next/link";
import { toolReading } from "@/lib/content-links";

export function RelatedReading({slug}:{slug:string}) {
  const links=toolReading[slug];
  if(!links?.length)return null;
  return <aside className="card related-reading"><h2 className="card-title">A little more guidance</h2><ul className="plain-list">{links.map(link=><li key={link.href}><Link href={link.href} className="text-link-inline">{link.label} →</Link></li>)}</ul></aside>;
}
