type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "split";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  if (align === "split") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.25fr) minmax(280px, .75fr)", gap: "48px", alignItems: "end" }}>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="heading-xl">{title}</h2>
        </div>
        {description ? <p className="body-lg">{description}</p> : null}
      </div>
    );
  }
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="heading-xl">{title}</h2>
      {description ? <p className="body-lg" style={{ marginTop: 28 }}>{description}</p> : null}
    </div>
  );
}
