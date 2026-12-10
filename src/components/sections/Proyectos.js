"use client";

import { useState } from "react";
import Image from "next/image";
import { proyectos } from "@/data/contenido";
import styles from "./Proyectos.module.css";

export default function Proyectos() {
  const [activa, setActiva] = useState(0);
  const total = proyectos.fotos.length;
  const mover = (paso) => setActiva((actual) => (actual + paso + total) % total);

  return (
    <section id={proyectos.id} className={styles.seccion}>
      <div className={styles.interior}>
        <div className={styles.carrusel} aria-roledescription="carrusel" aria-label="Fotos de proyectos">
          {proyectos.fotos.map((foto, i) => (
            <Image
              key={i}
              src={foto.src}
              alt={foto.alt}
              fill
              sizes="(max-width: 900px) 90vw, 35vw"
              loading="eager"
              className={`${styles.foto} ${i === activa ? styles.visible : ""}`}
              aria-hidden={i !== activa}
            />
          ))}
          {total > 1 && (
            <>
              <button type="button" className={`${styles.flecha} ${styles.izquierda}`} onClick={() => mover(-1)} aria-label="Foto anterior">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 2L7 12l9 10" /></svg>
              </button>
              <button type="button" className={`${styles.flecha} ${styles.derecha}`} onClick={() => mover(1)} aria-label="Foto siguiente">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2l9 10-9 10" /></svg>
              </button>
              <p className="sr-only" aria-live="polite">{`Foto ${activa + 1} de ${total}`}</p>
            </>
          )}
        </div>

        <div className={styles.texto}>
          <h1 className={styles.titulo}>{proyectos.titulo}</h1>
          <p className={styles.parrafo}>{proyectos.texto}</p>
        </div>
      </div>
    </section>
  );
}
