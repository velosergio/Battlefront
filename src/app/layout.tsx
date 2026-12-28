import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/global.css';
import './access.css';

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js lee los metadatos desde el layout.
export const metadata = { title: 'Battlefront · Duelo contra IA' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
