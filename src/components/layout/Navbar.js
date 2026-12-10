"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { empresa, menu } from "@/data/contenido";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className={styles.barra}>
      <div className={styles.interior}>
        <Link href="/" className={styles.logo} onClick={() => setAbierto(false)}>
          <Image src={empresa.logo} alt={`${empresa.nombre} ${empresa.descripcion}`} width={211} height={80} loading="eager" />
        </Link>

        <button
          type="button"
          className={styles.hamburguesa}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto(!abierto)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="menu-principal" className={`${styles.menu} ${abierto ? styles.abierto : ""}`} aria-label="Principal">
          <ul>
            {menu.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setAbierto(false)}>
                  {item.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
