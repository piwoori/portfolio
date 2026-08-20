export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-6 py-32"
    >
      <div className="border-t border-neutral-800 pt-16">
        <p className="mb-16 text-sm uppercase tracking-[0.2em] text-neutral-500">
          02 / About Me
        </p>

        <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              About
            </h2>
          </div>

          <div>
            <p className="max-w-3xl text-2xl font-medium leading-10 text-neutral-200 md:text-3xl md:leading-[1.5]">
              문제를 단순히 해결하는 것을 넘어,
              <br />
              더 나은 구조와 방법을 고민합니다.
            </p>

            <p className="mt-10 max-w-2xl text-base leading-8 text-neutral-400">
              백엔드 개발과 시스템 설계에 관심을 가지고 있습니다.
              프로젝트를 진행하며 기능 구현뿐만 아니라 기술을 선택한 이유와
              구조적인 문제를 고민하고 해결하는 과정을 중요하게 생각합니다.
            </p>

            <div className="mt-16 grid gap-10 sm:grid-cols-3">
              <div>
                <p className="mb-3 text-sm text-neutral-600">01</p>
                <p className="font-medium">Backend</p>
                <p className="mt-2 text-sm leading-6 text-neutral-500">
                  서버와 시스템 구조
                </p>
              </div>

              <div>
                <p className="mb-3 text-sm text-neutral-600">02</p>
                <p className="font-medium">Problem Solving</p>
                <p className="mt-2 text-sm leading-6 text-neutral-500">
                  원인을 찾고 해결하는 과정
                </p>
              </div>

              <div>
                <p className="mb-3 text-sm text-neutral-600">03</p>
                <p className="font-medium">Growth</p>
                <p className="mt-2 text-sm leading-6 text-neutral-500">
                  기록하고 개선하는 개발
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}