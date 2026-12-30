import styles from "./About.module.css";
import SEO from "../components/SEO";
import GameBanner from "../components/GameBanner";

const AREAS = [
  {
    title: "Android",
    lead: "Apps nativos e multiplataforma, offline-first.",
    accent: "#b794ff",
    tech: ["Kotlin", "Jetpack Compose", "Flutter", "Dart", "Room"],
  },
  {
    title: "Desktop",
    lead: "Software para Windows, do utilitário ao runtime nativo.",
    accent: "#6ea8ff",
    tech: ["C++", "C#", "Python", "CMake", "SDL3"],
  },
  {
    title: "Games",
    lead: "Jogos próprios na Antônio Rafael Games e clássicos de volta à vida.",
    accent: "#ff7a6b",
    tech: ["Godot 4", "GDScript", "Unreal Engine", "Phaser 3", "Blender"],
  },
];

export default function About({ onSeeProjects }) {
  return (
    <section className="section" aria-labelledby="about-title">
      <SEO
        title="Antônio Rafael — Desenvolvedor Android, Desktop e Games"
        description="CEO da A&R Software Development. Apps Android em Kotlin e Flutter, software de desktop em C++, C# e Python e jogos na Antônio Rafael Games."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Antônio Rafael Souza Cruz de Noronha",
          jobTitle: "CEO & Desenvolvedor Android, Desktop e Games",
          url: "https://antoniorafael.dev/",
          sameAs: [
            "https://www.linkedin.com/in/antonio-rafael-souza-cruz-de-noronha-249539111/",
            "https://github.com/Ald3b4r4n",
            "https://wa.me/5561982887294",
          ],
        }}
      />
      <div className="container">
        <div className={styles.hero}>
          {/* Photo + eyebrow row */}
          <div className={styles.intro}>
            <img
              src="/hero-photo.jpg"
              alt="Antônio Rafael"
              className={styles.avatar}
              width={72}
              height={72}
              loading="eager"
              decoding="async"
            />
            <div className={styles.eyebrow}>
              <span className={styles.dot} aria-hidden="true" />
              CEO — A&amp;R Software Development
            </div>
          </div>

          <h1 id="about-title" className={styles.display}>
            Do mobile
            <br />
            <span className={styles.gradient}>ao desktop.</span>
          </h1>

          <p className={styles.lead}>
            Projeto e desenvolvo aplicativos Android, nativos em Kotlin e
            multiplataforma em Flutter, e softwares para desktop em C++, C# e
            Python. Arquitetura sólida, desempenho e qualidade, do protótipo à
            entrega.
          </p>

          {/* Bio pessoal */}
          <div className={styles.bio}>
            <p>
              Sou Antônio Rafael — Engenheiro de Software, policial
              militar, casado e pai. Fundei a A&amp;R Software Development para
              construir produtos digitais que resolvem problemas reais do dia a
              dia. Trago da minha jornada disciplina, responsabilidade e uma
              obsessão por entregar software que funciona.
            </p>
            <p>
              Os jogos são a minha paixão. Na Antônio Rafael Games, a divisão de
              jogos da empresa, dirijo e desenvolvo Mistress of Blood, para
              Windows e Android.
            </p>
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={onSeeProjects}
            >
              Ver projetos
              <span className={styles.arrow} aria-hidden="true">
                &rarr;
              </span>
            </button>
            <a
              href="https://github.com/Ald3b4r4n"
              target="_blank"
              rel="noreferrer"
              className={styles.btnSecondary}
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/antonio-rafael-souza-cruz-de-noronha-249539111/"
              target="_blank"
              rel="noreferrer"
              className={styles.btnSecondary}
            >
              LinkedIn
            </a>
            <a
              href="https://wa.me/5561982887294"
              target="_blank"
              rel="noreferrer"
              className={styles.btnSecondary}
            >
              WhatsApp
            </a>
          </div>

          <GameBanner />

          <div className={styles.areas}>
            {AREAS.map((area) => (
              <div
                key={area.title}
                className={styles.area}
                style={{ "--accent": area.accent }}
              >
                <h2 className={styles.areaTitle}>{area.title}</h2>
                <p className={styles.areaLead}>{area.lead}</p>
                <ul className={styles.chips} aria-label={`Stack ${area.title}`}>
                  {area.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
