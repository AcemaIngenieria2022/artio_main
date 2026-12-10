import Image from "next/image";
import { servicios } from "@/data/contenido";
import Boton from "@/components/shared/Boton";
import styles from "./Servicios.module.css";

export default function Servicios() {
  return (
    <section id={servicios.id} className={styles.seccion}>
      <div className={styles.interior}>
        <div className={styles.destacado}>
          <Image src={servicios.imagenFondo.src} alt={servicios.imagenFondo.alt} fill sizes="(max-width: 900px) 90vw, 32vw" loading="eager" className={styles.tronco} />
          <div className={styles.destacadoTexto}>
            <h2 className={styles.titulo}>{servicios.titulo}</h2>
            <Boton href={servicios.boton.href}>{servicios.boton.texto}</Boton>
          </div>
        </div>

        <ul className={styles.tarjetas}>
          {servicios.tarjetas.map((tarjeta, i) => (
            <li key={i} className={styles.tarjeta}>
              <div className={styles.foto}>
                <Image src={tarjeta.imagen.src} alt={tarjeta.imagen.alt} fill sizes="(max-width: 900px) 90vw, 22vw" />
              </div>
              <p className={styles.parrafo}>{tarjeta.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
