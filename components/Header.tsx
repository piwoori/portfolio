export default function Header() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
      <a
        href="#"
        className="text-lg font-semibold tracking-tight"
      >
        WOORI.DEV
      </a>

      <nav className="hidden gap-6 text-sm text-neutral-400 md:flex">
        <a href="#projects" className="transition hover:text-white">
          Projects
        </a>

        <a href="#about" className="transition hover:text-white">
          About
        </a>

        <a href="#skills" className="transition hover:text-white">
          Skills
        </a>

        <a href="#experience" className="transition hover:text-white">
          Experience
        </a>

        <a href="#contact" className="transition hover:text-white">
          Contact
        </a>
      </nav>

      <a
        href="#projects"
        className="text-sm text-neutral-400 transition hover:text-white md:hidden"
      >
        Projects ↓
      </a>
    </header>
  );
}