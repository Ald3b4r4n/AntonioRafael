import styles from "./GameBanner.module.css";
import { MOB_SITE } from "../data/projects";

const DIR = "/projects/mistress-of-blood";

/** Chamada da home para o jogo da Antônio Rafael Games */
export default function GameBanner() {
  return (
    <aside className={styles.banner} aria-labelledby="mob-banner">
      <img className={styles.scene} src={`${DIR}/cenario.webp`} alt="" />
      <img
        className={styles.hero}
        src={`${DIR}/antonius.webp`}
        alt=""
        width={750}
        height={688}
        decoding="async"
      />
      <div className={styles.body}>
        <h2 id="mob-banner" className={styles.logo}>
          <img
            src={`${DIR}/logo.webp`}
            alt="Mistress of Blood"
            width={640}
            height={420}
            decoding="async"
          />
        </h2>
        <p className={styles.line}>
          Metroidvania gótico para Android e PC. Jogue a demonstração grátis.
        </p>
        <a
          className={styles.cta}
          href={MOB_SITE}
          target="_blank"
          rel="noreferrer"
        >
          Conhecer o jogo <span aria-hidden="true">&#x2197;</span>
        </a>
      </div>
    </aside>
  );
}
