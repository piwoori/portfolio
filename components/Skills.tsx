const skills = [
  {
    category: "Backend",
    items: ["Java", "Spring Boot", "Node.js", "Express"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "Redis", "Prisma"],
  },
  {
    category: "AI / ML",
    items: ["Python", "FastAPI", "YOLO"],
  },
  {
    category: "Infra & Tools",
    items: ["Docker", "Git", "GitHub"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-6 py-32"
    >
      <div className="border-t border-neutral-800 pt-16">
        <p className="mb-16 text-sm uppercase tracking-[0.2em] text-neutral-500">
          03 / Skills
        </p>

        <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Skills
            </h2>
          </div>

          <div className="grid gap-x-12 gap-y-16 sm:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.category}>
                <h3 className="mb-6 text-sm uppercase tracking-[0.15em] text-neutral-500">
                  {skill.category}
                </h3>

                <div className="space-y-3">
                  {skill.items.map((item) => (
                    <p
                      key={item}
                      className="border-b border-neutral-900 pb-3 text-xl text-neutral-200"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}