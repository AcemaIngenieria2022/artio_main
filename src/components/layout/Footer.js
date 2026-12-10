import Image from "next/image";
import { empresa, pie } from "@/data/contenido";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.pie}>
      <Image src={empresa.logo} alt={`${empresa.nombre} ${empresa.descripcion}`} width={211} height={80} className={styles.logo} />
      <p className={styles.texto}>{pie.texto}</p>
    </footer>
  );
}
