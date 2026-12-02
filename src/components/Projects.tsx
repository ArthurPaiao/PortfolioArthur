import { ArrowUpRight, ExternalLink } from "lucide-react";
import { getProjects, type Project } from "@/data/projects";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/locales";
import { getDictionary, type Dictionary } from "@/i18n/ui";
import { GithubIcon } from "./BrandIcons";
import SectionHeader from "./SectionHeader";
import ProjectPreview from "./ui/ProjectPreview";
import { Rise, SpotlightCard } from "./ui/Motion";

type Labels = Dictionary["projects"];

function previewLabels(project: Project, t: Labels) {
  return {
    illustrative: t.illustrative,
    screenshotAlt: t.screenshotAlt(project.title),
    illustrativeAlt: t.illustrativeAlt(project.title),
  };
}

function ProjectLinks({ project, t }: { project: Project; t: Labels }) {
  const links = [
    project.githubUrl && { href: project.githubUrl, label: t.code, icon: GithubIcon },
    project.demoUrl && { href: project.demoUrl, label: t.live, icon: ExternalLink },
  ].filter((link) => !!link);
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {links.map(({ href, label, icon: Icon }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${label}: ${project.title}`}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-line text-sm text-muted hover:text-fg hover:border-line-strong hover:bg-surface-2 transition-colors"
        >
          <Icon className="w-3.5 h-3.5" />
          {label}
        </a>
      ))}
    </div>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((tech) => (
        <li key={tech} className="tag">
          {tech}
        </li>
      ))}
    </ul>
  );
}

function Meta({ project }: { project: Project }) {
  if (!project.result && !project.status) return null;
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
      {project.status && (
        <span className="inline-flex items-center gap-1.5 text-accent font-medium">
          <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-accent" />
          {project.status}
        </span>
      )}
      {project.result && <span className="font-mono text-xs text-muted">{project.result}</span>}
    </p>
  );
}

// Estudo de caso grande: imagem, descrição e o passo a passo do projeto
function FeaturedProject({ project, t }: { project: Project; t: Labels }) {
  return (
    <Rise>
      <SpotlightCard className="group card p-5 md:p-7 grid lg:grid-cols-[1.1fr_1fr] gap-8 items-start hover:border-accent/40">
        <ProjectPreview
          project={project}
          labels={previewLabels(project, t)}
          sizes="(min-width: 1024px) 520px, 100vw"
        />
        <div className="flex flex-col gap-5">
          <div>
            <p className="label text-accent">{t.featured}</p>
            <h3 className="mt-2 font-display text-3xl font-medium tracking-tight text-fg">{project.title}</h3>
          </div>
          <p className="text-muted leading-relaxed">{project.description}</p>
          {project.steps && (
            <div>
              <p className="label mb-3">{t.howItWorks}</p>
              <ol className="space-y-2">
                {project.steps.map((step, i) => (
                  <li key={step} className="flex gap-3 text-sm text-muted leading-relaxed">
                    <span className="font-mono text-xs text-accent mt-0.5 w-5 shrink-0">0{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          )}
          <Meta project={project} />
          <Stack items={project.stack} />
          <ProjectLinks project={project} t={t} />
        </div>
      </SpotlightCard>
    </Rise>
  );
}

function ProjectCard({ project, t, index }: { project: Project; t: Labels; index: number }) {
  return (
    <Rise className="h-full" delay={(index % 2) * 0.08}>
      <SpotlightCard className="group card h-full p-4 md:p-5 flex flex-col gap-5 hover:border-accent/40 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(15,20,40,0.35)]">
        <ProjectPreview
          project={project}
          labels={previewLabels(project, t)}
          sizes="(min-width: 768px) 460px, 100vw"
        />
        <div className="flex flex-col gap-3 flex-1">
          <h3 className="font-display text-xl font-medium tracking-tight text-fg">{project.title}</h3>
          <p className="text-sm text-muted leading-relaxed">{project.description}</p>
          <Meta project={project} />
        </div>
        <Stack items={project.stack} />
        <ProjectLinks project={project} t={t} />
      </SpotlightCard>
    </Rise>
  );
}

export default function Projects({ locale }: { locale: Locale }) {
  const projects = getProjects(locale);
  const t = getDictionary(locale).projects;
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => p !== featured);

  return (
    <section id="projetos" className="py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader title={t.title} description={t.description} />

        <div className="space-y-6">
          {featured && <FeaturedProject project={featured} t={t} />}
          <div className="grid md:grid-cols-2 gap-6">
            {rest.map((project, i) => (
              <ProjectCard key={project.slug} project={project} t={t} index={i} />
            ))}
          </div>
        </div>

        <div className="mt-10">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-muted hover:text-fg transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            {t.moreOnGithub}
            <ArrowUpRight
              aria-hidden
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
