import { Rise } from "./ui/Motion";

type Props = {
  title: string;
  description?: string;
};

// Título da seção e uma linha de contexto. O <span> recebe o marca-texto do agente do topo.
export default function SectionHeader({ title, description }: Props) {
  return (
    <Rise className="mb-10 md:mb-12 max-w-2xl">
      <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-fg leading-[1.05]">
        <span>{title}</span>
      </h2>
      {description && <p className="mt-3 text-muted leading-relaxed">{description}</p>}
    </Rise>
  );
}
