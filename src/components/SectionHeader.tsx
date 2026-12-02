import Reveal from "./Reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
};

// Cabeçalho de seção: número e rótulo em mono, título e uma linha de contexto
export default function SectionHeader({ index, eyebrow, title, description }: Props) {
  return (
    <Reveal className="mb-12 md:mb-14 max-w-2xl">
      <p className="label flex items-center gap-3">
        <span className="text-accent">{index}</span>
        <span aria-hidden className="h-px w-8 bg-line-strong" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-fg">{title}</h2>
      {description && <p className="mt-3 text-muted leading-relaxed">{description}</p>}
    </Reveal>
  );
}
