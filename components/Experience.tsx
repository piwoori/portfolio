const experiences = [
  {
    year: "2026",
    title: "Codisay AI All-in-One",
    description: "AI·소프트웨어 개발 중심 교육 과정",
  },
  {
    year: "2025",
    title: "Capstone Project",
    description: "Lotify 프로젝트 진행 및 팀 리딩",
  },
  {
    year: "2024",
    title: "Korea IT Society",
    description: "Re-Treiver 프로젝트 및 논문 작성",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-6 py-32"
    >
      <div className="border-t border-neutral-800 pt-16">
        <p className="mb-16 text-sm uppercase tracking-[0.2em] text-neutral-500">
          04 / Experience
        </p>

        <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Experience
            </h2>
          </div>

          <div>
            {experiences.map((experience) => (
              <div
                key={`${experience.year}-${experience.title}`}
                className="grid gap-5 border-t border-neutral-800 py-10 first:border-t-0 first:pt-0 sm:grid-cols-[100px_1fr]"
              >
                <p className="text-sm text-neutral-500">
                  {experience.year}
                </p>

                <div>
                  <h3 className="text-xl font-medium text-neutral-200">
                    {experience.title}
                  </h3>

                  <p className="mt-3 leading-7 text-neutral-500">
                    {experience.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}