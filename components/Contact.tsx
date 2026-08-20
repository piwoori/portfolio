export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-6 py-32"
    >
      <div className="border-t border-neutral-800 pt-16">
        <p className="mb-16 text-sm uppercase tracking-[0.2em] text-neutral-500">
          05 / Contact
        </p>

        <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Contact
            </h2>
          </div>

          <div>
            <p className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Let&apos;s build
              <br />
              something better.
            </p>

            <p className="mt-8 max-w-xl leading-8 text-neutral-400">
              새로운 기회와 협업에 열려 있습니다.
              <br />
              언제든 편하게 연락 주세요.
            </p>

            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="mailto:piwoori_@naver.com"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-neutral-200"
              >
                Email ↗
              </a>

              <a
                href="https://github.com/piwoori"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-neutral-700 px-6 py-3 text-sm font-medium transition hover:border-neutral-500"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-32 flex flex-col gap-4 border-t border-neutral-800 pt-8 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Woori Pi</p>

          <a
            href="#"
            className="transition hover:text-neutral-300"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}