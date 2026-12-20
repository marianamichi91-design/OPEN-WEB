import "./ejemplos.css";

// Los ejemplos son negocios ficticios: no se indexan en buscadores.
export const metadata = {
  robots: { index: false, follow: true },
};

export default function LayoutEjemplos({ children }) {
  return children;
}
