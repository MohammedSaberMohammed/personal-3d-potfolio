import ScrollReveal from './ScrollReveal';

interface SectionDividerProps {
  label: string;
  color: string;
}

export default function SectionDivider({ label, color }: SectionDividerProps) {
  return (
    <ScrollReveal direction="up">
      <div className="py-16 px-6">
        <div
          className="text-center mb-4 font-orbitron text-[10px] tracking-[6px] uppercase"
          style={{ color }}
        >
          {label}
        </div>
        <div
          className="h-px w-full max-w-4xl mx-auto"
          style={{
            background: `linear-gradient(90deg, transparent, ${color}50 30%, ${color}50 70%, transparent)`,
          }}
        />
      </div>
    </ScrollReveal>
  );
}
