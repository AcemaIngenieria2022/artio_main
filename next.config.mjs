/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sitio estático: `npm run build` genera la carpeta out/ lista para subir al hosting.
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Permite probar con `npm run dev` desde el celular por la IP del PC (red local).
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '172.*.*.*'],
};

export default nextConfig;
