import { useMemo, useState } from "react";
import styles from "./Projects.module.css";
import SEO from "../components/SEO";
import {
  CATEGORIES,
  COMPACT,
  FEATURED,
  GITHUB_PROFILE,
  PROJECTS,
  REGULAR,
  categoryLabel,
} from "../data/projects";

function ProjectLinks({ project, size = "md" }) {
  const { demo, repo, title } = project;
  if (!demo && !repo && !project.private) return null;
  return (
    <div className={`${styles.links} ${size === "sm" ? styles.linksSm : ""}`}>
      {demo && (
        <a
          href={demo}
          target="_blank"
          rel="noreferrer"
          className={styles.linkPrimary}
          aria-label={`Abrir ${title} no ar`}
        >
          Ver projeto <span aria-hidden="true">&#x2197;</span>
        </a>
      )}
      {repo && (
        <a
          href={repo}
          target="_blank"
          rel="noreferrer"
          className={styles.linkGhost}
          aria-label={`Código de ${title} no GitHub`}
        >
          GitHub <span aria-hidden="true">&#x2197;</span>
        </a>
      )}
      {project.private && (
        <span className={styles.privateBadge} title="Código-fonte fechado">
          Código privado
        </span>
      )}
    </div>
  );
}

function Gallery({ images, title }) {
  if (!images?.length) return null;
  const mobile = images.every((i) => i.height / i.width > 1.6);
  return (
    <ul
      className={`${styles.gallery} ${mobile ? styles.galleryMobile : ""}`}
      aria-label={`Capturas de ${title}`}
      data-count={images.length}
    >
      {images.map((img) => (
        <li key={img.src} className={styles.shot}>
          <img
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            loading="lazy"
            decoding="async"
          />
        </li>
      ))}
    </ul>
  );
}

function TechRow({ tech }) {
  return (
    <ul className={styles.techRow} aria-label="Tecnologias">
      {tech.map((t) => (
        <li key={t} className={styles.techTag}>
          {t}
        </li>
      ))}
    </ul>
  );
}

function FeaturedCard({ project }) {
  return (
    <li className={styles.featured}>
      <article
        className={styles.featuredCard}
        aria-labelledby={`p-${project.slug}`}
      >
        <div className={styles.featuredBody}>
          <div className={styles.cardTop}>
            <span className={styles.category}>
              {categoryLabel(project.category)}
            </span>
            <span className={styles.status}>{project.status}</span>
          </div>
          <h3 id={`p-${project.slug}`} className={styles.featuredTitle}>
            {project.title}
          </h3>
          <p className={styles.tagline}>{project.tagline}</p>
          <p className={styles.cardDesc}>{project.desc}</p>
          <TechRow tech={project.tech} />
          <ProjectLinks project={project} />
        </div>
        <Gallery images={project.images} title={project.title} />
      </article>
    </li>
  );
}

function ProjectCard({ project }) {
  const cover = project.images?.[0];
  return (
    <li>
      <article className={styles.card} aria-labelledby={`p-${project.slug}`}>
        {cover && (
          <div className={styles.cover}>
            <img
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              loading="lazy"
              decoding="async"
            />
          </div>
        )}
        <div className={styles.cardBody}>
          <div className={styles.cardTop}>
            <span className={styles.category}>
              {categoryLabel(project.category)}
            </span>
            <span className={styles.status}>{project.status}</span>
          </div>
          <h3 id={`p-${project.slug}`} className={styles.cardTitle}>
            {project.title}
          </h3>
          <p className={styles.tagline}>{project.tagline}</p>
          <p className={styles.cardDesc}>{project.desc}</p>
          <TechRow tech={project.tech} />
          <ProjectLinks project={project} size="sm" />
        </div>
      </article>
    </li>
  );
}

function CompactCard({ project }) {
  const href = project.demo ?? project.repo;
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={styles.otherCard}
      >
        <span className={styles.otherTitle}>{project.title}</span>
        <span className={styles.otherDesc}>
          {project.tagline}. {project.desc}
        </span>
        <span className={styles.otherArrow} aria-hidden="true">
          &#x2197;
        </span>
      </a>
    </li>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const { featured, regular, compact } = useMemo(() => {
    const matches = (p) => filter === "all" || p.category === filter;
    return {
      featured: FEATURED.filter(matches),
      regular: REGULAR.filter(matches),
      compact: COMPACT.filter(matches),
    };
  }, [filter]);

  const counts = useMemo(() => {
    const c = { all: PROJECTS.length };
    for (const cat of CATEGORIES) {
      c[cat.id] = PROJECTS.filter((p) => p.category === cat.id).length;
    }
    return c;
  }, []);

  const empty = !featured.length && !regular.length && !compact.length;

  return (
    <section className="section" aria-labelledby="projects-title">
      <SEO
        title="Projetos"
        description="Produtos digitais, apps Android e Flutter, ferramentas de IA para desenvolvedores e jogos: MounTrack, Singularity IDE, Hivemind, Pulse, Callorias e mais."
        path="/projetos"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: PROJECTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            ...(p.demo || p.repo ? { url: p.demo ?? p.repo } : {}),
          })),
        }}
      />
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Portfólio</p>
          <h1 id="projects-title" className={styles.heading}>
            Produtos, ferramentas e experimentos
          </h1>
          <p className={styles.sub}>
            SaaS em produção, apps Android e Flutter, ferramentas de IA para
            quem programa e alguns jogos. Código aberto no{" "}
            <a
              href={GITHUB_PROFILE}
              target="_blank"
              rel="noreferrer"
              className={styles.inlineLink}
            >
              GitHub
            </a>
            ; os projetos de código fechado trazem uma síntese e capturas.
          </p>
        </div>

        <div
          className={styles.filters}
          role="group"
          aria-label="Filtrar projetos por categoria"
        >
          {[{ id: "all", label: "Todos" }, ...CATEGORIES].map((c) => (
            <button
              key={c.id}
              type="button"
              className={styles.filter}
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {c.label}
              <span className={styles.count}>{counts[c.id]}</span>
            </button>
          ))}
        </div>

        {featured.length > 0 && (
          <div className={styles.block}>
            <h2 className={styles.blockHeading}>Em destaque</h2>
            <ul className={styles.featuredList}>
              {featured.map((p) => (
                <FeaturedCard key={p.slug} project={p} />
              ))}
            </ul>
          </div>
        )}

        {regular.length > 0 && (
          <div className={styles.block}>
            <h2 className={styles.blockHeading}>
              {filter === "all" ? "Mais trabalhos" : categoryLabel(filter)}
            </h2>
            <ul className={styles.grid}>
              {regular.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </ul>
          </div>
        )}

        {compact.length > 0 && (
          <div className={styles.otherSection}>
            <h2 className={styles.otherHeading}>Outros projetos</h2>
            <ul className={styles.otherGrid}>
              {compact.map((p) => (
                <CompactCard key={p.slug} project={p} />
              ))}
            </ul>
          </div>
        )}

        {empty && <p className={styles.sub}>Nenhum projeto nesta categoria.</p>}

        <p className={styles.footerNote}>
          Mais experimentos e protótipos em{" "}
          <a
            href={`${GITHUB_PROFILE}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className={styles.inlineLink}
          >
            github.com/Ald3b4r4n
          </a>
          .
        </p>
      </div>
    </section>
  );
}
