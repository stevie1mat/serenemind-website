import { webFaq } from "@/lib/faq";

export function FAQ() {
  return (
    <section className="landing-section" id="faq">
      <div className="section-head">
        <div>
          <p className="eyebrow">Questions, answered plainly</p>
          <h2 className="section-title">Privacy and backup FAQs</h2>
        </div>
      </div>
      <div className="faq-list">
        {webFaq.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
