import Link from "next/link";
import Image from "next/image";
import styles from "./Boton.module.css";

// Botón con forma de píldora. Si href es externo (wa.me, tel:, mailto:) se usa <a>.
export default function Boton({ href, children, icono, tamano = "normal", externo = false }) {
  const clase = `${styles.boton} ${tamano === "grande" ? styles.grande : ""}`;
  const contenido = (
    <>
      {icono && <Image src={icono} alt="" width={28} height={28} className={styles.icono} />}
      <span>{children}</span>
    </>
  );

  if (externo || !href.startsWith("/")) {
    const nuevaPestana = href.startsWith("http");
    return (
      <a href={href} className={clase} {...(nuevaPestana ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {contenido}
      </a>
    );
  }

  return (
    <Link href={href} className={clase}>
      {contenido}
    </Link>
  );
}
