import Image from "next/image";
import type { Project } from "@/data/projects";

type Props = {
  project: Pick<Project, "title" | "image" | "illustrative" | "demoUrl">;
  /** Textos traduzidos pelo chamador. */
  labels: { illustrative: string; screenshotAlt: string; illustrativeAlt: string };
  sizes: string;
  priority?: boolean;
};

// Moldura de janela com a imagem do projeto. Captura real mostra o endereço do site;
// prévia ilustrativa avisa que é ilustrativa, para não passar por print do app no ar.
export default function ProjectPreview({ project, labels, sizes, priority }: Props) {
  const host = !project.illustrative && project.demoUrl ? project.demoUrl.replace(/^https?:\/\//, "") : null;

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface-2">
      <div className="flex items-center gap-3 h-8 px-3 border-b border-line">
        <span aria-hidden className="flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-line-strong" />
          <span className="w-2 h-2 rounded-full bg-line-strong" />
          <span className="w-2 h-2 rounded-full bg-line-strong" />
        </span>
        <span className="font-mono text-[11px] text-subtle truncate">{host ?? labels.illustrative}</span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image
          src={project.image}
          alt={project.illustrative ? labels.illustrativeAlt : labels.screenshotAlt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}
