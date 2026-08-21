import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Link
          href="/"
          className="text-sm text-neutral-500 transition hover:text-white"
        >
          ← Back
        </Link>

        <div className="mt-20">
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-neutral-500">
            Project {String(project.id).padStart(2, "0")}
          </p>

          <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
            {project.title}
          </h1>

          <p className="mt-5 text-xl text-neutral-400">
            {project.subtitle}
          </p>
        </div>

        <div className="relative mt-16 aspect-[16/9] overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            priority
            className="object-contain p-6"
          />
        </div>

        <div className="mt-24 grid gap-16 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
              Overview
            </p>
          </div>

          <div>
            <p className="text-xl leading-9 text-neutral-300">
              {project.overview}
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="mb-3 text-sm text-neutral-500">
                  Period
                </p>
                <p>{project.period}</p>
              </div>

              <div>
                <p className="mb-3 text-sm text-neutral-500">
                  Role
                </p>

                {project.role.map((role) => (
                  <p key={role}>{role}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <section className="mt-32 border-t border-neutral-800 pt-16">
          <p className="mb-10 text-sm uppercase tracking-[0.2em] text-neutral-500">
            Tech Stack
          </p>

          <div className="flex flex-wrap gap-3">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {project.architectureImage && (
          <section className="mt-32 border-t border-neutral-800 pt-16">
            <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
                  Architecture
                </p>
              </div>

              <div>
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900">
                  <Image
                    src={project.architectureImage}
                    alt={`${project.title} system architecture`}
                    fill
                    className="object-contain p-6"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {project.architectureDescription && (
          <p className="mt-6 leading-8 text-neutral-400">
            {project.architectureDescription}
          </p>
        )}

        <section className="mt-32 border-t border-neutral-800 pt-16">
          <p className="mb-10 text-sm uppercase tracking-[0.2em] text-neutral-500">
            Key Features
          </p>

          <div className="space-y-5">
            {project.features.map((feature, index) => (
              <div
                key={feature}
                className="flex gap-6 border-b border-neutral-900 pb-5"
              >
                <span className="text-neutral-600">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="text-lg">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-32 border-t border-neutral-800 pt-16">
          <p className="mb-12 text-sm uppercase tracking-[0.2em] text-neutral-500">
            Problem & Solution
          </p>

          <div className="space-y-20">
            {project.problems.map((item, index) => (
              <div key={index}>
                <p className="mb-8 text-3xl font-semibold">
                  Problem {String(index + 1).padStart(2, "0")}
                </p>

                <div className="grid gap-10 md:grid-cols-2">
                  <div>
                    <p className="mb-2 text-sm text-neutral-500">
                      Problem
                    </p>
                    <p className="leading-7 text-neutral-300">
                      {item.problem}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-sm text-neutral-500">
                      Cause
                    </p>
                    <p className="leading-7 text-neutral-300">
                      {item.cause}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-sm text-neutral-500">
                      Solution
                    </p>
                    <p className="leading-7 text-neutral-300">
                      {item.solution}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-sm text-neutral-500">
                      Result
                    </p>
                    <p className="leading-7 text-neutral-300">
                      {item.result}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-32 border-t border-neutral-800 pt-16">
          <p className="mb-10 text-sm uppercase tracking-[0.2em] text-neutral-500">
            Result
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {project.result.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-neutral-800 p-6"
              >
                <p className="text-lg font-medium text-white">
                  {item.title}
                </p>

                <p className="mt-2 leading-7 text-neutral-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-32 border-t border-neutral-800 pt-16">
          <p className="mb-10 text-sm uppercase tracking-[0.2em] text-neutral-500">
            Retrospective
          </p>

          <p className="max-w-3xl text-xl leading-9 text-neutral-300">
            {project.retrospective}
          </p>
        </section>

        <div className="mt-32 border-t border-neutral-800 pt-10">
          <Link
            href="/#projects"
            className="text-sm text-neutral-400 transition hover:text-white"
          >
            ← Back to Projects
          </Link>
        </div>
      </section>
    </main>
  );
}