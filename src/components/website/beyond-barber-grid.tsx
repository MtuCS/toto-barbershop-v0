"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Images, Sparkles } from "lucide-react"
import type { MerchandiseStory } from "@/types"
import { extractStoryAllImages } from "@/lib/beyond-the-barber"
import { cn } from "@/lib/utils"

interface BeyondBarberGridProps {
  projects: MerchandiseStory[]
}

export function BeyondBarberGrid({ projects }: BeyondBarberGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("ALL")

  const categories = useMemo(() => {
    const seen = new Set<string>()
    const list: string[] = []
    for (const p of projects) {
      const cat = (p.subtitle || "").trim()
      if (cat && !seen.has(cat)) {
        seen.add(cat)
        list.push(cat)
      }
    }
    return list
  }, [projects])

  const filtered = useMemo(() => {
    if (activeCategory === "ALL") return projects
    return projects.filter(
      (p) => (p.subtitle || "").trim() === activeCategory
    )
  }, [projects, activeCategory])

  const showFeaturedSpotlight = activeCategory === "ALL" && filtered.length >= 2
  const featuredProject = showFeaturedSpotlight ? filtered[0] : null
  const gridProjects = showFeaturedSpotlight ? filtered.slice(1) : filtered

  // Balance desktop columns cleanly (2x2 for 4 items, 3-col for 3/5/6+)
  const gridColsClass =
    gridProjects.length === 2 || gridProjects.length === 4
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

  const countLabel = String(filtered.length).padStart(2, "0")

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Subordinate Editorial Index & Filter Bar (Phân cấp rõ ràng dưới Hero H1) */}
      <div className="flex flex-col gap-4 border-y border-white/10 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3 shrink-0">
          <span className="h-px w-7 bg-[#79b8a7]/70" aria-hidden="true" />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#79b8a7] tabular-nums">
            Danh sách dự án{" "}
            <span className="text-white/50">({countLabel})</span>
          </p>
        </div>

        {categories.length >= 2 && (
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Lọc dự án theo nhóm hoạt động"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "ALL"}
              onClick={() => setActiveCategory("ALL")}
              className={cn(
                "rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer active:scale-[0.98]",
                activeCategory === "ALL"
                  ? "border-[#79b8a7] bg-[#79b8a7] text-[#07110f] shadow-[0_0_20px_rgba(121,184,167,0.25)]"
                  : "border-white/15 bg-white/[0.03] text-white/75 hover:border-[#79b8a7]/45 hover:text-white"
              )}
            >
              Tất cả ({projects.length})
            </button>

            {categories.map((cat) => {
              const isSelected = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer active:scale-[0.98]",
                    isSelected
                      ? "border-[#79b8a7] bg-[#79b8a7] text-[#07110f] shadow-[0_0_20px_rgba(121,184,167,0.25)]"
                      : "border-white/15 bg-white/[0.03] text-white/75 hover:border-[#79b8a7]/45 hover:text-white"
                  )}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Featured Project Spotlight Card (Dự án đầu tiên) */}
      {featuredProject && (
        <FeaturedProjectCard project={featuredProject} index={0} />
      )}

      {/* Grid Cards cho các dự án còn lại */}
      {gridProjects.length > 0 && (
        <div className={cn("grid gap-6 lg:gap-7", gridColsClass)}>
          {gridProjects.map((project, idx) => (
            <ProjectCard
              key={String(project.id)}
              project={project}
              index={showFeaturedSpotlight ? idx + 1 : idx}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function FeaturedProjectCard({
  project,
  index,
}: {
  project: MerchandiseStory
  index: number
}) {
  const imageCount = extractStoryAllImages(project).length
  const coverSrc = project.heroImage || "/images/merch-lifestyle.png"

  return (
    <Link
      href={`/merchandise/${project.slug}`}
      className="group relative block rounded-[2rem] border border-[#79b8a7]/30 bg-gradient-to-br from-[#79b8a7]/10 via-white/[0.02] to-transparent p-1.5 shadow-[0_25px_60px_rgba(0,0,0,0.75)] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#79b8a7]/65 hover:shadow-[0_25px_60px_rgba(121,184,167,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#79b8a7]"
    >
      <div className="grid grid-cols-1 overflow-hidden rounded-[calc(2rem-0.375rem)] border border-white/5 bg-[#0a1916]/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] lg:grid-cols-12">
        {/* Left Cover Photo */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/50 lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
          <Image
            src={coverSrc}
            alt={project.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110f]/80 via-transparent to-black/20 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0a1916]/85" />

          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[11px] font-bold text-[#79b8a7] tabular-nums backdrop-blur-md">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#79b8a7]/35 bg-[#07110f]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#79b8a7] backdrop-blur-md">
              <Sparkles className="size-3" />
              Tiêu điểm
            </span>
          </div>
        </div>

        {/* Right Editorial Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <div>
            {project.subtitle && (
              <span className="inline-flex items-center rounded-full border border-[#79b8a7]/30 bg-[#79b8a7]/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#79b8a7]">
                {project.subtitle}
              </span>
            )}

            <h2 className="mt-4 font-sans text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.25] transition-colors duration-500 group-hover:text-[#79b8a7]">
              {project.title}
            </h2>

            <p className="mt-4 font-sans text-sm sm:text-base leading-relaxed text-white/70 line-clamp-4">
              {project.manifesto}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-white/55 tabular-nums">
              <Images className="size-4 text-[#79b8a7]" />
              <span>{imageCount} hình ảnh</span>
            </span>

            <span className="inline-flex items-center gap-2.5 rounded-full bg-[#79b8a7] py-1.5 pl-5 pr-1.5 text-xs font-bold uppercase tracking-wider text-[#07110f] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:bg-[#68a494] group-hover:shadow-[0_0_20px_rgba(121,184,167,0.35)]">
              <span>XEM CHI TIẾT</span>
              <span className="flex size-7 items-center justify-center rounded-full bg-[#07110f]/15 text-[#07110f] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="size-3.5 stroke-[2.5]" />
              </span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

function ProjectCard({
  project,
  index,
}: {
  project: MerchandiseStory
  index: number
}) {
  const imageCount = extractStoryAllImages(project).length
  const coverSrc = project.heroImage || "/images/merch-lifestyle.png"

  return (
    <Link
      href={`/merchandise/${project.slug}`}
      className="group relative flex flex-col rounded-[2rem] border border-white/10 bg-white/[0.02] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:border-[#79b8a7]/45 hover:shadow-[0_25px_55px_rgba(0,0,0,0.7)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#79b8a7]"
    >
      <div className="flex flex-1 flex-col overflow-hidden rounded-[calc(2rem-0.375rem)] border border-white/5 bg-[#0a1916]/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]">
        {/* Cover Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/50">
          <Image
            src={coverSrc}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1916]/85 via-transparent to-black/25" />

          <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#79b8a7] tabular-nums backdrop-blur-md">
              {String(index + 1).padStart(2, "0")}
            </span>

            {project.subtitle && (
              <span className="rounded-full border border-[#79b8a7]/35 bg-[#07110f]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#79b8a7] backdrop-blur-md">
                {project.subtitle}
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <h2 className="font-sans text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.28] transition-colors duration-500 group-hover:text-[#79b8a7]">
              {project.title}
            </h2>

            <p className="mt-3 font-sans text-sm leading-relaxed text-white/65 line-clamp-3">
              {project.manifesto}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-white/50 tabular-nums">
              <Images className="size-3.5 text-[#79b8a7]" />
              <span>{imageCount} hình ảnh</span>
            </span>

            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#79b8a7] transition-colors group-hover:text-[#9bd0c1]">
              <span>Xem chi tiết</span>
              <span className="flex size-7 items-center justify-center rounded-full border border-[#79b8a7]/35 bg-[#79b8a7]/10 text-[#79b8a7] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#79b8a7] group-hover:bg-[#79b8a7] group-hover:text-[#07110f]">
                <ArrowUpRight className="size-3.5 stroke-[2.5]" />
              </span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
