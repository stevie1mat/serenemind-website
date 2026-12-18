import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { publicPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = publicPageMetadata({title:"About SereneMind CBT & Our Editorial Approach",description:"Learn who SereneMind CBT is for, how our self-help content is written and sourced, and the limits of our women-focused CBT tools.",path:"/about"});
export default function AboutPage(){
  return <div className="page-shell" data-scene="garden"><Header /><main id="main-content">
    <section className="page-hero"><div className="container-page content-narrow"><p className="eyebrow">About SereneMind CBT</p><h1>Practical tools. Clear limits.</h1><p>Women-focused CBT-informed self-help, with room for your own experience.</p></div></section>
    <article className="content-page"><div className="container-page content-narrow">
      <h2>Who this is for</h2><p>SereneMind CBT offers educational exercises for women navigating anxious thoughts, everyday overwhelm, mood and life changes. Personal tools work without an account and save entries in your browser. They do not diagnose conditions or provide clinician-delivered therapy.</p>
      <h2>How our content is produced</h2><p>Content is published by SereneMind CBT and may be drafted with AI assistance. We link to relevant public healthcare guidance and distinguish practical examples from medical information. We do not present an AI-generated draft as a clinician’s assessment.</p>
      <p>Unless a qualified reviewer is explicitly named on a page, the content has not been independently clinically reviewed. Sources support the information described; linking to an organisation does not mean it endorses this app.</p>
      <h2>Sources, examples and updates</h2><p>Our guides link to sources such as the NHS and NICE. Example journal entries are illustrative, not testimonials. Publication and update dates appear on articles. An update date reflects a content change, not a promise that the app is suitable for every situation.</p>
      <h2>Your choices and privacy</h2><p>Personal entries remain in this browser unless you export or back them up. Optional AI features explain transfers separately. <Link href="/privacy">Read the privacy policy</Link> for details and local storage limitations.</p>
      <h2>Explore the practical library</h2><p>Our collection pairs situation-specific guides with optional private reflection worksheets. <Link href="/content-library">Explore articles and worksheets</Link>. Examples are illustrative and can be adapted to your own circumstances.</p>
      <h2>Corrections and contact</h2><p>If you find an unclear statement or a broken source, contact <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with the page address and the issue.</p>
      <h2>When you need more support</h2><p>These tools do not replace professional assessment or treatment. Speak with a qualified health professional about persistent, severe or disruptive symptoms. If you are in immediate danger, contact local emergency services.</p>
      <Link href="/articles" className="btn btn-secondary">Browse the articles</Link>
    </div></article></main><Footer compact /></div>;
}
