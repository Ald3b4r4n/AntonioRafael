import { useRef, useState } from "react";
import styles from "./GameSpotlight.module.css";

const DIR = "/projects/mistress-of-blood";

/** Destaque do jogo: a pintura, a história e o cinema com trailer e lutas */
export default function GameSpotlight({ project }) {
  const { title, tagline, desc, tech, status, demo, images, videos } = project;
  const [current, setCurrent] = useState(videos[0]);
  const player = useRef(null);

  const play = (video) => {
    if (video.src === current.src) {
      player.current?.play?.()?.catch(() => {});
      return;
    }
    setCurrent(video);
  };

  return (
    <article className={styles.spot} aria-labelledby={`p-${project.slug}`}>
      <div className={styles.top}>
        <img className={styles.scene} src={`${DIR}/cenario.webp`} alt="" />
        <img
          className={styles.hero}
          src={`${DIR}/antonius.webp`}
          alt="Antonius Ravel, de armadura e capa, com a espada na mão"
          width={750}
          height={688}
          decoding="async"
        />
        <div className={styles.body}>
          <h2 id={`p-${project.slug}`} className={styles.logo}>
            <img
              src={`${DIR}/logo.webp`}
              alt={title}
              width={640}
              height={420}
              decoding="async"
            />
          </h2>
          <p className={styles.tagline}>{tagline}</p>
          <p className={styles.desc}>{desc}</p>
          <div className={styles.links}>
            <a
              className={styles.primary}
              href={demo}
              target="_blank"
              rel="noreferrer"
            >
              Página do jogo <span aria-hidden="true">&#x2197;</span>
            </a>
            <a
              className={styles.ghost}
              href={`${demo}#baixar`}
              target="_blank"
              rel="noreferrer"
            >
              Baixar para Android
            </a>
          </div>
          <p className={styles.meta}>
            {status}. {tech.join(", ")}. Código privado.
          </p>
        </div>
      </div>

      <div className={styles.cinema}>
        <video
          key={current.src}
          ref={player}
          className={styles.screen}
          controls
          playsInline
          preload="none"
          autoPlay={current !== videos[0]}
          poster={current.poster}
          src={current.src}
          aria-label={`${title}: ${current.title}`}
          width={1280}
          height={720}
        />
        <ul className={styles.reel} aria-label="Escolha o vídeo">
          {videos.map((video) => (
            <li key={video.src}>
              <button
                type="button"
                className={styles.clip}
                aria-pressed={video.src === current.src}
                onClick={() => play(video)}
              >
                <img
                  src={video.poster}
                  alt=""
                  width={960}
                  height={540}
                  loading="lazy"
                  decoding="async"
                />
                <span>{video.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ul className={styles.shots} aria-label={`Capturas de ${title}`}>
        {images.map((img) => (
          <li key={img.src}>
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

      <p className={styles.studio}>
        <img
          src={`${DIR}/selo.webp`}
          alt="Antonio Rafael Games"
          width={420}
          height={290}
          loading="lazy"
          decoding="async"
        />
      </p>
    </article>
  );
}
