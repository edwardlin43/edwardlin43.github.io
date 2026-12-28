import { ArrowLeft, Download, Search } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"
import { StarBackground } from "@/components/StarBackground"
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
  { code: "CHEM 1E03", name: "General Chemistry for Engineering I", year: "1st Year", subject: "CHEM", pdf: "/school-notes/CHEM-1E03/CHEM-1E03-Summary-Sheet.pdf", pdfLabel: "CHEM 1E03 Summary Sheet" },
  { code: "ENGINEER 1P13 A/B", name: "Integrated Cornerstone Design Projects in Engineering", year: "1st Year", subject: "ENGINEERING", pdf: "/school-notes/ENGINEER-1P13/1P13-NaSc-Lecture-Notes.pdf", pdfLabel: "ENGINEER 1P13 NaSc Lecture Notes" },
  { code: "MATH 1ZA3", name: "Engineering Mathematics I", year: "1st Year", subject: "MATH" },
  { code: "MATH 1ZB3", name: "Engineering Mathematics II A", year: "1st Year", subject: "MATH" },
  { code: "MATH 1ZC3", name: "Engineering Mathematics II B", year: "1st Year", subject: "MATH" },
  { code: "PHYSICS 1D03", name: "Introductory Mechanics", year: "1st Year", subject: "PHYSICS" },
  {
    code: "PHYSICS 1E03",
    name: "Waves, Electricity and Magnetic Fields",
    year: "1st Year",
    subject: "PHYSICS",
    resources: [
      { label: "PHYS 1E03 Test 2 Summary Sheet", pdf: "/school-notes/PHYSICS-1E03/PHYS-1E03-Test-2-Summary-Sheet.pdf" },
      { label: "PHYS 1E03 Post-Test 2 Summary Sheet", pdf: "/school-notes/PHYSICS-1E03/PHYS-Post-Test-2-Summary-Sheet.pdf" },
      { label: "PHYS 1E03 Textbook Notes", pdf: "/school-notes/PHYSICS-1E03/PHYS-1E03-Textbook-Notes.pdf" },
    ],
  },
  {
    code: "COMPENG 2DI4",
    name: "Logic Design",
    year: "2nd Year",
    subject: "COMPENG",
    resources: [
      { label: "COMPENG 2DI4 Module 1 Summary Sheet", pdf: "/school-notes/COMPENG-2DI4/COMPENG-2DI4-Module-1-Summary-Sheet.pdf" },
      { label: "COMPENG 2DI4 Module 2 Summary Sheet", pdf: "/school-notes/COMPENG-2DI4/COMPENG-2DI4-Module-2-Summary-Sheet.pdf" },
      { label: "COMPENG 2DI4 Module 3 Summary Sheet", pdf: "/school-notes/COMPENG-2DI4/COMPENG-2DI4-Module-3-Summary-Sheet.pdf" },
      { label: "COMPENG 2DI4 Module 4 Summary Sheet", pdf: "/school-notes/COMPENG-2DI4/COMPENG-2DI4-Module-4-Summary-Sheet.pdf" },
      { label: "COMPENG 2DI4 Module 5 Summary Sheet", pdf: "/school-notes/COMPENG-2DI4/COMPENG-2DI4-Module-5-Summary-Sheet.pdf" },
      { label: "COMPENG 2DI4 Module 6 Summary Sheet", pdf: "/school-notes/COMPENG-2DI4/COMPENG-2DI4-Module-6-Summary-Sheet.pdf" },
      { label: "COMPENG 2DI4 Module 7 Summary Sheet", pdf: "/school-notes/COMPENG-2DI4/COMPENG-2DI4-Module-7-Summary-Sheet.pdf" },
      { label: "COMPENG 2DI4 Module 8 Summary Sheet", pdf: "/school-notes/COMPENG-2DI4/COMPENG-2DI4-Module-8-Summary-Sheet.pdf" },
      { label: "COMPENG 2DI4 Module 9 Summary Sheet", pdf: "/school-notes/COMPENG-2DI4/COMPENG-2DI4-Module-9-Summary-Sheet.pdf" },
      { label: "COMPENG 2DI4 Module 10 Summary Sheet", pdf: "/school-notes/COMPENG-2DI4/COMPENG-2DI4-Module-10-Summary-Sheet.pdf" },
    ],
  },
  { code: "COMPENG 2DX3", name: "Microprocessor Systems Project", year: "2nd Year", subject: "COMPENG" },
  {
    code: "COMPENG 2SH4",
    name: "Principles of Programming",
    year: "2nd Year",
    subject: "COMPENG",
    pdf: "/school-notes/COMPENG-2SH4/COMPENG-2SH4-C++-Lecture-Notes.pdf",
    pdfLabel: "COMPENG 2SH4 C++ Lecture Notes",
  },
  { code: "COMPENG 2SI3", name: "Data Structures and Algorithms", year: "2nd Year", subject: "COMPENG" },
  {
    code: "ELECENG 2CI4",
    name: "Introduction to Circuit Analysis",
    year: "2nd Year",
    subject: "ELECENG",
    resources: [
      { label: "ELECENG 2CI4 Module 1 Summary Sheet", pdf: "/school-notes/ELECENG-2CI4/ELECENG-2CI4-Module-1-Summary-Sheet.pdf" },
      { label: "ELECENG 2CI4 Module 2 Summary Sheet", pdf: "/school-notes/ELECENG-2CI4/ELECENG-2CI4-Module-2-Summary-Sheet.pdf" },
      { label: "ELECENG 2CI4 Module 3 Summary Sheet", pdf: "/school-notes/ELECENG-2CI4/ELECENG-2CI4-Module-3-Summary-Sheet.pdf" },
      { label: "ELECENG 2CI4 Module 4 Summary Sheet", pdf: "/school-notes/ELECENG-2CI4/ELECENG-2CI4-Module-4-Summary-Sheet.pdf" },
      { label: "ELECENG 2CI4 Module 5 Summary Sheet", pdf: "/school-notes/ELECENG-2CI4/ELECENG-2CI4-Module-5-Summary-Sheet.pdf" },
      { label: "ELECENG 2CI4 Module 6 Summary Sheet", pdf: "/school-notes/ELECENG-2CI4/ELECENG-2CI4-Module-6-Summary-Sheet.pdf" },
      { label: "ELECENG 2CI4 Module 7 Summary Sheet", pdf: "/school-notes/ELECENG-2CI4/ELECENG-2CI4-Module-7-Summary-Sheet.pdf" },
      { label: "ELECENG 2CI4 Module 8 Summary Sheet", pdf: "/school-notes/ELECENG-2CI4/ELECENG-2CI4-Module-8-Summary-Sheet.pdf" },
    ],
  },
  { code: "COMPENG 2CF3", name: "Circuits and Waves", year: "2nd Year", subject: "COMPENG" },
  { code: "ELECENG 2EI4", name: "Electronic Devices and Circuits I", year: "2nd Year", subject: "ELECENG" },
  {
    code: "ENGINEER 2PX3",
    name: "Engineering: Communications and Social Impact",
    year: "2nd Year",
    subject: "ENGINEERING",
  },
  {
    code: "MATH 2Z03",
    name: "Engineering Mathematics III",
    year: "2nd Year",
    subject: "MATH",
    resources: [
      { label: "MATH 2Z03 Lecture Notes", pdf: "/school-notes/MATH-2Z03/MATH-2Z03-Lecture-Notes.pdf" },
      { label: "MATH 2Z03 Summary Sheet", pdf: "/school-notes/MATH-2Z03/MATH-2Z03-Sumary-Sheet.pdf" },
    ],
  },
  {
    code: "STATS 3Y03",
    name: "Probability and Statistics for Engineering",
    year: "2nd Year",
    subject: "STATS",
    resources: [
      { label: "STATS 3Y03 Summary Sheet", pdf: "/school-notes/STATS-3Y03/STATS-3Y03-Summary-Sheet.pdf" },
      { label: "STATS 3Y03 Chapter 2 Textbook Notes", pdf: "/school-notes/STATS-3Y03/STATS-3Y03-Chapter-2-Textbook-Notes.pdf" },
      { label: "STATS 3Y03 Chapter 3 Textbook Notes", pdf: "/school-notes/STATS-3Y03/STATS-3Y03-Chapter-3-Textbook-Notes.pdf" },
      { label: "STATS 3Y03 Chapter 4 Textbook Notes", pdf: "/school-notes/STATS-3Y03/STATS-3Y03-Chapter-4-Textbook-Notes.pdf" },
      { label: "STATS 3Y03 Chapter 5 Textbook Notes", pdf: "/school-notes/STATS-3Y03/STATS-3Y03-Chapter-5-Textbook-Notes.pdf" },
      { label: "STATS 3Y03 Chapter 6 Textbook Notes", pdf: "/school-notes/STATS-3Y03/STATS-3Y03-Chapter-6-Textbook-Notes.pdf" },
      { label: "STATS 3Y03 Chapter 7 Textbook Notes", pdf: "/school-notes/STATS-3Y03/STATS-3Y03-Chapter-7-Textbook-Notes.pdf" },
      { label: "STATS 3Y03 Chapter 8 Textbook Notes", pdf: "/school-notes/STATS-3Y03/STATS-3Y03-Chapter-8-Textbook-Notes.pdf" },
      { label: "STATS 3Y03 Chapter 9 Textbook Notes", pdf: "/school-notes/STATS-3Y03/STATS-3Y03-Chapter-9-Textbook-Notes.pdf" },
      { label: "STATS 3Y03 Chapter 10 Textbook Notes", pdf: "/school-notes/STATS-3Y03/STATS-3Y03-Chapter-10-Textbook-Notes.pdf" },
      { label: "STATS 3Y03 Chapter 11 Textbook Notes", pdf: "/school-notes/STATS-3Y03/STATS-3Y03-Chapter-11-Textbook-Notes.pdf" },
      { label: "STATS 3Y03 Chapter 13 Textbook Notes", pdf: "/school-notes/STATS-3Y03/STATS-3Y03-Chapter-13-Textbook-Notes.pdf" },
    ],
  },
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
                  {course.resources?.length ? (
                    <div className="mt-4 space-y-3 border-t border-border/60 pt-3">
                      {course.resources.map((resource) => {
                        const resourcePath = `${import.meta.env.BASE_URL}${resource.pdf.replace(/^\//, "")}`
                        return (
                          <div key={resource.pdf}>
                            <p className="mb-2 text-left text-[10px] font-medium text-muted-foreground underline">
                              {resource.label}
                            </p>
                            <div className="flex items-center gap-2 text-[11px]">
                              <a
                                href={resourcePath}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-primary hover:underline"
                              >
                                <Search size={15} />
                                <span>Preview Resources</span>
                              </a>
                              <a
                                href={resourcePath}
                                download
                                className="ml-auto inline-flex items-center gap-2 text-primary hover:underline"
                              >
                                <Download size={15} />
                                <span>Download Resources</span>
                              </a>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ) : course.pdf ? (
                    <div className="mt-4 border-t border-border/60 pt-3">
                      <p className="mb-2 text-left text-[10px] font-medium text-muted-foreground underline">
                        {course.pdfLabel || "Course Resources"}
                      </p>
                      <div className="flex items-center gap-2 text-[11px]">
                        <a
                          href={`${import.meta.env.BASE_URL}${course.pdf.replace(/^\//, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-primary hover:underline"
                        >
                          <Search size={15} />
                          <span>Preview Resources</span>
                        </a>
                        <a
                          href={`${import.meta.env.BASE_URL}${course.pdf.replace(/^\//, "")}`}
                          download
                          className="ml-auto inline-flex items-center gap-2 text-primary hover:underline"
                        >
                          <Download size={15} />
                          <span>Download Resources</span>
                        </a>
                      </div>
                      <span className="mt-2 block text-right text-[10px] text-muted-foreground">PDF</span>
                    </div>
                  ) : (
                    <div className="mt-4 flex items-center gap-2 border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
                      <Download size={15} />
                      <span>PDF coming soon</span>
                    </div>
                  )}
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
