import type { Faq } from "@/lib/services";
export const Faqs = ({ items }: { items: Faq[] }) => (
  <div className="faq">{items.map((f) => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
);
