import { useMemo, useState } from "react";
import styles from "./Projects.module.css";
import SEO from "../components/SEO";
import GameSpotlight from "../components/GameSpotlight";
import {
  CATEGORIES,
  COMPACT,
  FEATURED,
  GITHUB_PROFILE,
  PROJECTS,
  REGULAR,
  SPOTLIGHT,
  categoryLabel,
} from "../data/projects";

const ACCENTS = {
  Kotlin: "#b794ff",
  Flutter: "#5cc8ff",
  "C++": "#6ea8ff",
  "C#": "#7ee0a1",
  Python: "#ffd45c",
  TypeScript: "#78e8ff",
  JavaScript: "#fcd34d",
};
const accentOf = (p) => ACCENTS[p.tech[0]] ?? "#78e8ff";

/** Capa gerada para projetos sem capturas: ícone do app ou iniciais */
function Poster({ project }) {
  const initials = project.title
    .replace(/[^\p{L}\p{N} ]/gu, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div className={styles.poster} aria-hidden="true">
      {project.icon ? (
        <img src={project.icon} alt="" width={112} height={112} />
      ) : (
        <span className={styles.monogram}>{initials}</span>
      )}
      <span className={styles.posterLang}>{project.tech[0]}</span>
    </div>
  );
}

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
        style={{ "--accent": accentOf(project) }}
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
        {project.images ? (
          <Gallery images={project.images} title={project.title} />
        ) : (
          <Poster project={project} />
        )}
      </article>
    </li>
  );
}

function ProjectCard({ project }) {
  const cover = project.images?.[0];
  return (
    <li>
      <article
        className={styles.card}
        style={{ "--accent": accentOf(project) }}
        aria-labelledby={`p-${project.slug}`}
      >
        {cover ? (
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
        ) : (
          <div className={styles.cover}>
            <Poster project={project} />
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

const SECTION_COPY = {
  android: {
    title: "Apps Android",
    lead: "Nativos em Kotlin com Jetpack Compose e multiplataforma em Flutter.",
  },
  desktop: {
    title: "Software de desktop",
    lead: "Kotlin, C++ e Python: programas, runtimes e utilitários.",
  },
  ia: {
    title: "IA & Dev Tools",
    lead: "Ferramentas para quem programa com agentes.",
  },
  web: { title: "Web & SaaS", lead: "Produtos e sites no ar." },
  games: {
    title: "Games",
    lead: "Jogos próprios da Antônio Rafael Games e ports que rodam a cópia original do jogador.",
  },
};

function Section({ id, featured, regular }) {
  const copy = SECTION_COPY[id];
  if (!featured.length && !regular.length) return null;
  return (
    <div className={styles.block}>
      <h2 className={styles.blockHeading}>{copy.title}</h2>
      <p className={styles.blockLead}>{copy.lead}</p>
      {featured.length > 0 && (
        <ul className={styles.featuredList}>
          {featured.map((p) => (
            <FeaturedCard key={p.slug} project={p} />
          ))}
        </ul>
      )}
      {regular.length > 0 && (
        <ul className={styles.grid}>
          {regular.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const matches = (p) => filter === "all" || p.category === filter;
  const compact = COMPACT.filter(matches);

  const counts = useMemo(() => {
    const c = { all: PROJECTS.length };
    for (const cat of CATEGORIES) {
      c[cat.id] = PROJECTS.filter((p) => p.category === cat.id).length;
    }
    return c;
  }, []);

  return (
    <section className="section" aria-labelledby="projects-title">
      <SEO
        title="Projetos"
        description="Mistress of Blood, da Antônio Rafael Games, apps Android em Kotlin e Flutter e software de desktop em C++ e Python: ThunderMan, Pulse, Vega e mais."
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
            Projetos de{" "}
            <span className={styles.gradient}>mobile, desktop e games</span>
          </h1>
          <p className={styles.sub}>
            Aplicativos Android em Kotlin e Flutter, softwares para desktop em
            C++, C# e Python e jogos em Godot. Código aberto no{" "}
            <a
              href={GITHUB_PROFILE}
              target="_blank"
              rel="noreferrer"
              className={styles.inlineLink}
            >
              GitHub
            </a>
            .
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

        {SPOTLIGHT && matches(SPOTLIGHT) && (
          <GameSpotlight project={SPOTLIGHT} />
        )}

        {CATEGORIES.filter((c) => filter === "all" || filter === c.id).map(
          (c) => (
            <Section
              key={c.id}
              id={c.id}
              featured={FEATURED.filter(
                (p) => p.category === c.id && p !== SPOTLIGHT,
              )}
              regular={REGULAR.filter((p) => p.category === c.id)}
            />
          ),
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
