import Image from "next/image";
import { contacto, empresa, enlaces } from "@/data/contenido";
import Boton from "@/components/shared/Boton";
import styles from "./Contacto.module.css";

export default function Contacto() {
  const { botones } = contacto;

  return (
    <section id={contacto.id} className={styles.seccion}>
      <div className={styles.tarjeta}>
        <div className={styles.principal}>
          <p className={styles.etiqueta}>{contacto.etiqueta}</p>
          <h2 className={styles.titulo}>{contacto.titulo}</h2>
          <p className={styles.parrafo}>{contacto.texto}</p>

          <div className={styles.botones}>
            <Boton href={enlaces.whatsapp} icono={botones.whatsapp.icono} tamano="grande" externo>
              {botones.whatsapp.texto}
            </Boton>
            <Boton href={enlaces.telefono} icono={botones.llamar.icono} tamano="grande" externo>
              {`${botones.llamar.texto} ${empresa.telefonoVisible}`}
            </Boton>
            <Boton href={enlaces.correo} icono={botones.correo.icono} tamano="grande" externo>
              {botones.correo.texto}
            </Boton>
          </div>
        </div>

        <aside className={styles.lateral}>
          {contacto.info.map((bloque) => (
            <div key={bloque.titulo} className={styles.bloque}>
              <h3 className={styles.bloqueTitulo}>{bloque.titulo}</h3>
              <p className={styles.bloqueTexto}>{bloque.texto}</p>
            </div>
          ))}
          <Image
            src={contacto.imagenDecorativa.src}
            alt={contacto.imagenDecorativa.alt}
            width={245}
            height={255}
            className={styles.decorativa}
          />
        </aside>
      </div>
    </section>
  );
}
