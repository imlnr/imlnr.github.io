export function SectionHeading({
  content,
  number,
}: {
  content: { eyebrow: string; title: string; description?: string };
  number?: string;
}) {
  return (
    <div className="section-heading" data-reveal>
      <div>
        <span className="eyebrow" data-enter="first">
          {number && <span className="section-number">{number}</span>}
          {content.eyebrow}
        </span>
        <h2 data-enter="second">{content.title}</h2>
      </div>
      {content.description && <p data-enter="third">{content.description}</p>}
    </div>
  );
}
