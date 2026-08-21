import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-32"
    >
      <div className="mb-20">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-neutral-500">
          01 / Selected Projects
        </p>

        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Projects
        </h2>
      </div>

      <div>
        {projects.map((project) => (
          <article
            key={project.id}
            className="group border-t border-neutral-800 py-20 last:border-b"
          >
            <Link href={`/projects/${project.slug}`}>
              <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
                <div>
                  <p className="mb-4 text-sm text-neutral-600">
                    {String(project.id).padStart(2, "0")}
                  </p>

                  <h3 className="text-3xl font-semibold tracking-tight transition duration-300 group-hover:text-neutral-300 md:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-neutral-500">
                    {project.subtitle}
                  </p>
                </div>

                <div>
                  <div className="relative mb-8 min-h-72 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 transition duration-500 group-hover:border-neutral-700">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      className="object-contain p-4 transition duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  <p className="text-lg leading-8 text-neutral-300">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-neutral-800 px-3 py-1 text-xs text-neutral-400 transition duration-300 group-hover:border-neutral-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-8 inline-flex items-center gap-2 text-sm text-neutral-400 transition duration-300 group-hover:translate-x-1 group-hover:text-white">
                    View Project <span>↗</span>
                  </p>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}