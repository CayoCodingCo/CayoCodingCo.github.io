import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

type ProjectKey = 'sabor' | 'crystal' | 'aroma' | 'caribbean' | 'aura';
type Project = {
  key: ProjectKey;
  name: string;
  url: string;
  hostname: string;
  tag: 'client' | 'concept';
  desktop: string;
  mobile?: string;
};

const projects: Project[] = [
  { key: 'sabor', name: 'Sabor del Cayo', url: 'https://sabordelcayoonline.vercel.app/', hostname: 'sabordelcayoonline.vercel.app', tag: 'concept', desktop: 'sabor-desktop.webp', mobile: 'sabor-mobile.webp' },
  { key: 'crystal', name: 'Crystal Clear Pool Care', url: 'https://crystalclearpoolcare.vercel.app/', hostname: 'crystalclearpoolcare.vercel.app', tag: 'client', desktop: 'crystal-desktop.webp', mobile: 'crystal-mobile.webp' },
  { key: 'aroma', name: 'Aroma and Craft', url: 'https://aromacraft-sigma.vercel.app/', hostname: 'aromacraft-sigma.vercel.app', tag: 'concept', desktop: 'aroma-desktop.webp', mobile: 'aroma-mobile.webp' },
  { key: 'caribbean', name: 'Caribbean Estates', url: 'https://caribbean-dreams.vercel.app/', hostname: 'caribbean-dreams.vercel.app', tag: 'concept', desktop: 'caribbean-card.webp' },
  { key: 'aura', name: 'Aura Beauty', url: 'https://aura-beauty-snowy.vercel.app/', hostname: 'aura-beauty-snowy.vercel.app', tag: 'concept', desktop: 'aura-card.webp' },
];

function ProjectImage({ file, name, alt, width, height }: {
  file: string; name: string; alt: string; width: number; height: number;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className="cc-image-fallback">{name}</div> : (
    <img src={`${import.meta.env.BASE_URL}work/${file}`} alt={`${name}: ${alt}`}
      width={width} height={height} loading="lazy" decoding="async" onError={() => setFailed(true)} />
  );
}

function ProjectDetails({ project }: { project: Project }) {
  const { t } = useLang();
  return (
    <div className="cc-project-details">
      <span className={`cc-project-tag is-${project.tag}`}>{project.tag === 'client' ? t.work.clientTag : t.work.conceptTag}</span>
      <h3>{project.name}</h3>
      <p>{t.work[project.key]}</p>
      <a href={project.url} target="_blank" rel="noopener noreferrer">
        {t.work.visit} <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </div>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const { t } = useLang();
  return (
    <article className="cc-project-row">
      <div className="cc-project-media">
        <div className="cc-browser">
          <div className="cc-browser-bar" aria-hidden="true">
            <span className="cc-browser-dots"><i /><i /><i /></span>
            <span className="cc-address">{project.hostname}</span>
          </div>
          <div className="cc-browser-screen">
            <ProjectImage file={project.desktop} name={project.name} alt={t.work.desktop} width={1600} height={727} />
          </div>
        </div>
        {project.mobile && <div className="cc-phone">
          <ProjectImage file={project.mobile} name={project.name} alt={t.work.mobile} width={600} height={857} />
        </div>}
      </div>
      <ProjectDetails project={project} />
    </article>
  );
}

export function Work() {
  const { t } = useLang();
  return (
    <section id="work" className="cc-work pb-10 lg:pb-20">
      <div className="cc-work-inner">
        <p className="cc-work-label">{t.work.label}</p>
        <h2>{t.work.title}</h2>
        <p className="cc-work-intro">{t.work.intro}</p>
        <div className="cc-project-rows">
          {projects.slice(0, 3).map(project => <ProjectRow key={project.key} project={project} />)}
        </div>
        <h3 className="cc-more-heading">{t.work.more}</h3>
        <div className="cc-concept-grid">
          {projects.slice(3).map(project => (
            <article key={project.key} className="cc-concept-card">
              <div className="cc-concept-image">
                <ProjectImage file={project.desktop} name={project.name} alt={t.work.screenshot} width={1600} height={672} />
              </div>
              <ProjectDetails project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
