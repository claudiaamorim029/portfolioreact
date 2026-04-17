/**
 * Header Component
 * Design: Clean, professional header with sticky positioning
 * - Logo on the left
 * - Navigation menu on the right
 * - Smooth transitions on hover
 */

export default function Header() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-800 text-white shadow-lg">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tight">Claudia Amorim</div>
        <ul className="flex gap-8 list-none">
          <li>
            <a
              href="#sobre"
              onClick={(e) => handleNavClick(e, 'sobre')}
              className="text-white font-medium hover:text-blue-400 transition-colors duration-300"
            >
              Sobre Mim
            </a>
          </li>
          <li>
            <a
              href="#projetos"
              onClick={(e) => handleNavClick(e, 'projetos')}
              className="text-white font-medium hover:text-blue-400 transition-colors duration-300"
            >
              Meus Projetos
            </a>
          </li>
          <li>
            <a
              href="#contato"
              onClick={(e) => handleNavClick(e, 'contato')}
              className="text-white font-medium hover:text-blue-400 transition-colors duration-300"
            >
              Contato
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
