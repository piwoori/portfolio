export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center px-6">
      <div>
        <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
          Backend Developer
        </p>

        <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-7xl">
          Building better
          <br />
          backend systems.
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-400">
          서버의 구조와 문제 해결을 고민하는
          <br />
          백엔드 개발자 피우리입니다.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition duration-300 hover:-translate-y-0.5 hover:bg-neutral-200"
          >
            View Projects
          </a>

          <a
            href="https://github.com/piwoori"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-neutral-700 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:border-neutral-500"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}