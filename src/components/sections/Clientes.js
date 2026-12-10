import Image from "next/image";
import { clientes } from "@/data/contenido";
import styles from "./Clientes.module.css";

export default function Clientes() {
  return (
    <section id={clientes.id} className={styles.seccion}>
      <div className={styles.interior}>
        <div className={styles.foto}>
          <Image src={clientes.imagen.src} alt={clientes.imagen.alt} fill sizes="(max-width: 900px) 90vw, 33vw" />
        </div>
        <div className={styles.texto}>
          <h2 className={styles.titulo}>{clientes.titulo}</h2>
          <p className={styles.parrafo}>{clientes.texto}</p>
        </div>
      </div>
    </section>
  );
}
