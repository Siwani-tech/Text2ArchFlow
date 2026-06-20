interface SectionProps {
    title: string;
    items?: string[];
  }
  
  export function Section({
    title,
    items,
  }: SectionProps) {
    if (!items?.length) return null;
  
    return (
      <div className="section">
        <h3>{title}</h3>
  
        {items.map((item) => (
          <p key={item}>• {item}</p>
        ))}
      </div>
    );
  }