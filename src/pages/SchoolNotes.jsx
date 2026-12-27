import { ArrowLeft, Download, Search } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"
import { StarBackground } from "@/components/StarBackground"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Navbar } from "@/components/Navbar"
import { cn } from "@/lib/utils"

const filters = [
  "ALL",
  "1st Year",
  "2nd Year",
  "MATH",
  "PHYSICS",
  "CHEM",
  "COMPENG",
  "ELECENG",
  "STATS",
]

const courses = [
  { code: "CHEM 1E03", name: "General Chemistry for Engineering I", year: "1st Year", subject: "CHEM" },
  { code: "ENGINEER 1P13 A/B", name: "Integrated Cornerstone Design Projects in Engineering", year: "1st Year", subject: "ENGINEERING" },
  { code: "MATH 1ZA3", name: "Engineering Mathematics I", year: "1st Year", subject: "MATH" },
  { code: "MATH 1ZB3", name: "Engineering Mathematics II A", year: "1st Year", subject: "MATH" },
  { code: "MATH 1ZC3", name: "Engineering Mathematics II B", year: "1st Year", subject: "MATH" },
  { code: "PHYSICS 1D03", name: "Introductory Mechanics", year: "1st Year", subject: "PHYSICS" },
  { code: "PHYSICS 1E03", name: "Waves, Electricity and Magnetic Fields", year: "1st Year", subject: "PHYSICS" },
  { code: "COMPENG 2DI4", name: "Logic Design", year: "2nd Year", subject: "COMPENG" },
  { code: "COMPENG 2DX3", name: "Microprocessor Systems Project", year: "2nd Year", subject: "COMPENG" },
  { code: "COMPENG 2SH4", name: "Principles of Programming", year: "2nd Year", subject: "COMPENG" },
  { code: "COMPENG 2SI3", name: "Data Structures and Algorithms", year: "2nd Year", subject: "COMPENG" },
  { code: "ELECENG 2CI4", name: "Introduction to Electrical Engineering", year: "2nd Year", subject: "ELECENG" },
  { code: "ELECENG 2CF3", name: "Circuits and Waves", year: "2nd Year", subject: "ELECENG" },
  { code: "ELECENG 2EI4", name: "Electronic Devices and Circuits I", year: "2nd Year", subject: "ELECENG" },
  { code: "ENGINEER 2PX3", name: "Engineering Design 2: Communications and Social Impact", year: "2nd Year", subject: "ENGINEERING" },
  { code: "MATH 2Z03", name: "Engineering Mathematics III", year: "2nd Year", subject: "MATH" },
  { code: "STATS 3Y03", name: "Probability and Statistics for Engineering", year: "2nd Year", subject: "STATS" },
]

export const SchoolNotes = () => {
  const [activeFilter, setActiveFilter] = useState("ALL")
  const [searchQuery, setSearchQuery] = useState("")

  const visibleCourses = courses.filter((course) => {
    const matchesFilter =
      activeFilter === "ALL" ||
      course.year === activeFilter ||
      course.subject === activeFilter
    const searchableText = `${course.code} ${course.name}`.toLowerCase()
    return matchesFilter && searchableText.includes(searchQuery.trim().toLowerCase())
  })

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <ThemeToggle />
      <Navbar />
      <StarBackground />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-16 md:py-16">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-foreground/80 transition-colors hover:text-primary"
        >
          <ArrowLeft size={18} />
          Back to portfolio
        </Link>

        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold md:text-5xl">Notes and Resources</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            A collection of my own personal course notes.
          </p>
        </header>

        <div className="relative mb-4">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search course codes or names"
            className="w-full rounded-full border border-border bg-card/70 py-2.5 pl-12 pr-4 text-sm outline-none transition-colors focus:border-primary"
          />
        </div>

        <div className="mb-12 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[11px] font-medium uppercase tracking-wide transition-colors",
                activeFilter === filter
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card/70 text-foreground hover:border-primary"
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <section>
          {visibleCourses.length > 0 ? (
            <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
              {visibleCourses.map((course) => (
                <article
                  key={course.code}
                  className="border-b border-border pb-5"
                >
                  <span className="block w-fit text-left rounded-sm border border-primary px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-primary">
                    {course.code}
                  </span>
                  <h3 className="mt-2 text-left text-base font-semibold leading-tight">{course.name}</h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full border border-border px-2 py-0.5 text-[9px] text-muted-foreground">
                      {course.year}
                    </span>
                    {course.subject !== "ENGINEERING" && (
                      <span className="rounded-full border border-border px-2 py-0.5 text-[9px] text-muted-foreground">
                        {course.subject}
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
                    <Download size={15} />
                    <span>Download Resources</span>
                    <span className="ml-auto">PDF coming soon</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-lg border border-dashed border-border p-8 text-center text-muted-foreground">
              No courses match this search and filter.
            </p>
          )}
        </section>
      </main>
    </div>
  )
}
