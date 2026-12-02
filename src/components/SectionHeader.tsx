type Props = {
  title: string;
  description?: string;
};

// Título da seção e uma linha de contexto. O <span> recebe o marca-texto do agente do topo.
export default function SectionHeader({ title, description }: Props) {
  return (
    <div className="mb-10 md:mb-12 max-w-2xl">
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-fg">
        <span>{title}</span>
      </h2>
      {description && <p className="mt-3 text-muted leading-relaxed">{description}</p>}
    </div>
  );
}
