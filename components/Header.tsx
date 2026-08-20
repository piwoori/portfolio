export default function Header() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
      <div className="text-lg font-semibold tracking-tight">
        WOORI.DEV
      </div>

      <nav className="flex gap-6 text-sm text-neutral-400">
        <a href="#about" className="hover:text-white">
          About
        </a>

        <a href="#projects" className="hover:text-white">
          Projects
        </a>

        <a href="#skills" className="hover:text-white">
          Skills
        </a>

        <a href="#contact" className="hover:text-white">
          Contact
        </a>
        
        <a href="#experience" className="hover:text-white">
          Experience
        </a>
      </nav>
    </header>
  );
}