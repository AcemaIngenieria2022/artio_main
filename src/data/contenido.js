// Todo el contenido del sitio vive aquí. Los componentes no llevan textos ni rutas escritas.
// Mientras no haya textos reales se usa Lorem ipsum (PENDIENTE: reemplazar en el paso 2).

const LOREM_CORTO =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966.";
const LOREM_LARGO =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets.";

const IMG = "/imagenes/figma";

export const empresa = {
  nombre: "Artio",
  descripcion: "Ebanistería",
  logo: "/imagenes/artio-logo.webp",
  telefono: "+573106502497",
  telefonoVisible: "(+57) 3106502497",
  whatsapp: "573106502497",
  whatsappMensaje: "Hola Artio, quiero cotizar un proyecto en madera.",
  correo: "contacto@artio.com.co", // PENDIENTE: confirmar correo real
};

export const menu = [
  { texto: "Sobre nosotros", href: "/#sobre-nosotros" },
  { texto: "Productos/Servicios", href: "/#servicios" },
  { texto: "Contacto", href: "/#contacto" },
];

export const proyectos = {
  id: "sobre-nosotros",
  titulo: "Proyectos en madera",
  texto: LOREM_LARGO,
  // Fotos del carrusel. PENDIENTE: fotos reales de proyectos.
  fotos: [
    { src: `${IMG}/proyecto-1.png`, alt: "Proyecto en madera de Artio" },
    { src: `${IMG}/proyecto-1.png`, alt: "Proyecto en madera de Artio" },
    { src: `${IMG}/proyecto-1.png`, alt: "Proyecto en madera de Artio" },
  ],
};

export const servicios = {
  id: "servicios",
  titulo: "Servicios a medida",
  boton: { texto: "Conocer más", href: "/#contacto" },
  imagenFondo: { src: `${IMG}/tronco.png`, alt: "" },
  tarjetas: [
    { imagen: { src: `${IMG}/servicio-1.png`, alt: "Servicio de ebanistería" }, texto: LOREM_CORTO },
    { imagen: { src: `${IMG}/servicio-2.png`, alt: "Servicio de ebanistería" }, texto: LOREM_CORTO },
  ],
};

export const clientes = {
  id: "clientes",
  titulo: "Clientes Comerciales",
  texto: LOREM_CORTO,
  imagen: { src: `${IMG}/clientes.png`, alt: "Proyecto para clientes comerciales" },
};

export const contacto = {
  id: "contacto",
  etiqueta: "¡Comencemos hoy!",
  titulo: "Crea tu proyecto con Nosotros",
  texto: LOREM_CORTO,
  botones: {
    whatsapp: { texto: "Escríbenos por WhatsApp", icono: `${IMG}/icono-whatsapp.png` },
    llamar: { texto: "Llamar", icono: `${IMG}/icono-telefono.png` },
    correo: { texto: "Escríbenos por Email", icono: `${IMG}/icono-correo.png` },
  },
  info: [
    { titulo: "Horarios de atención", texto: "Lunes a Sábado 09:00 am - 06:00 pm" },
    {
      titulo: "Ubicación y despacho",
      texto: "Atención virtual y envíos nacionales directos desde nuestro taller de ebanistería en Colombia.",
    },
  ],
  imagenDecorativa: { src: `${IMG}/tronco-contacto.png`, alt: "" },
};

export const pie = {
  texto: `© ${new Date().getFullYear()} Artio Ebanistería. Todos los derechos reservados.`,
};

export const enlaces = {
  whatsapp: `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(empresa.whatsappMensaje)}`,
  telefono: `tel:${empresa.telefono}`,
  correo: `mailto:${empresa.correo}`,
};
