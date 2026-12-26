import { ArrowLeft, ExternalLink } from "lucide-react"
import { useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import { StarBackground } from "@/components/StarBackground"
import { ThemeToggle } from "@/components/ThemeToggle"
import { projects } from "@/data/projects"
import { NotFound } from "./NotFound"

export const ProjectPage = () => {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" })
  }, [slug])

  if (!project) {
    return <NotFound />
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <ThemeToggle />
      <StarBackground />

      <main className="relative z-10 mx-auto max-w-5xl px-4 py-16 text-left md:py-24">
        <Link
          to="/#projects"
          className="mb-8 inline-flex items-center gap-2 text-foreground/80 transition-colors hover:text-primary"
        >
          <ArrowLeft size={18} />
          Back to portfolio
        </Link>

        <article className="overflow-hidden rounded-lg bg-card shadow-xs">
          <img
            src={project.image}
            alt={project.title}
            className={`w-full object-cover ${
              project.slug === "blink-to-brain"
                ? "h-[32rem] object-[50%_30%]"
                : "max-h-[32rem]"
            }`}
          />

          <div className="p-6 md:p-10">
            <div className="mb-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="mb-4 text-3xl font-bold md:text-4xl">
              {project.title}
            </h1>
            <p className="leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            {project.resources?.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.resources.map((resource) => (
                  <a
                    key={resource.url}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cosmic-button inline-flex w-fit items-center gap-2"
                  >
                    {resource.label}
                    <ExternalLink size={16} />
                  </a>
                ))}
              </div>
            )}

            {project.timeline?.length > 0 && (
              <section className="mt-10">
                <h2 className="mb-6 border-b border-border pb-2 text-2xl font-semibold">
                  Project Timeline
                </h2>
                <div className="relative">
                  <span className="absolute bottom-0 left-3 top-0 w-px bg-border md:left-1/2" />
                  {project.timeline.map((event, index) => (
                    <div
                      key={event.date}
                      className="relative pb-10 md:grid md:grid-cols-2 md:gap-x-16"
                    >
                      <span className="absolute left-1 top-5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-card bg-primary md:left-1/2" />
                      <details
                        className={`group ml-8 rounded-lg border border-border bg-background/60 shadow-xs md:ml-0 md:w-full ${
                          index % 2 === 0 ? "md:col-start-1" : "md:col-start-2"
                        }`}
                      >
                        <summary className="cursor-pointer list-none p-5">
                          <div className="mb-2 flex items-center justify-between gap-3">
                            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                              {event.date}
                            </p>
                            <span
                              aria-hidden="true"
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-lg leading-none text-muted-foreground"
                            >
                              +
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold">{event.title}</h3>
                        </summary>
                        <div className="border-t border-border px-5 pb-5 pt-4">
                          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                            {event.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          {project.imageSlots?.[index] && (
                            typeof project.imageSlots[index] === "string" ? (
                              <div className="mt-5 flex aspect-[16/10] items-center justify-center rounded-md border-2 border-dashed border-border bg-secondary/20 px-4 text-center text-sm text-muted-foreground">
                                {project.imageSlots[index]}
                              </div>
                            ) : (
                              <figure className="mt-5">
                                <img
                                  src={project.imageSlots[index].src}
                                  alt={project.imageSlots[index].caption}
                                  className={`aspect-[16/10] w-full rounded-md object-cover ${
                                    project.slug === "blink-to-brain"
                                      ? "object-[50%_30%]"
                                      : ""
                                  }`}
                                />
                                <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                                  {project.imageSlots[index].caption}
                                </figcaption>
                              </figure>
                            )
                          )}
                        </div>
                      </details>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {project.gallery?.length > 0 && (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {project.gallery.map((photo) => (
                  <figure key={photo.image}>
                    <img
                      src={photo.image}
                      alt={photo.caption}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-md object-cover"
                    />
                    <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            {project.video && (
              <figure className="mt-8">
                <video
                  className="w-full rounded-md bg-black"
                  controls
                  preload="metadata"
                  playsInline
                >
                  <source src={project.video.src} type="video/mp4" />
                  Your browser does not support embedded video. You can{" "}
                  <a
                    href={project.video.src}
                    className="text-primary underline"
                    download
                  >
                    download the video
                  </a>
                  .
                </video>
                <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                  {project.video.caption}
                </figcaption>
              </figure>
            )}

            {project.sections?.map((section) => (
              <section key={section.heading} className="mt-8">
                <h2 className="mb-3 border-b border-border pb-2 text-2xl font-semibold">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mb-3 leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.items && (
                  <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </main>
    </div>
  )
}
