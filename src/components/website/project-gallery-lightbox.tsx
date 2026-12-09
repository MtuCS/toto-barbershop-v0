"use client"

import { useCallback, useEffect, useState } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X, ZoomIn, Images } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProjectGalleryLightboxProps {
  images: string[]
  projectTitle: string
}

export function ProjectGalleryLightbox({
  images,
  projectTitle,
}: ProjectGalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const total = images.length

  const close = useCallback(() => setActiveIndex(null), [])
  const prev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + total) % total))
  }, [total])
  const next = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % total))
  }, [total])

  useEffect(() => {
    if (activeIndex === null) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      if (event.key === "ArrowLeft") prev()
      if (event.key === "ArrowRight") next()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [activeIndex, close, prev, next])

  if (total === 0) return null

  return (
    <section
      id="thu-vien-anh"
      className="relative border-t border-white/10 bg-[#07110f] px-5 py-12 md:px-8 md:py-16"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#79b8a7]/30 bg-[#79b8a7]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#79b8a7] backdrop-blur-md">
              <Images className="size-3.5" />
              Gallery Hình Ảnh
            </span>
            <h2 className="mt-4 font-sans text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.25]">
              KHOẢNH KHẮC DỰ ÁN
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-white/55 font-sans">
            Nhấn vào từng hình ảnh để xem phóng to ({total} hình ảnh)
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3">
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Xem phóng to ảnh ${idx + 1} của dự án ${projectTitle}`}
              className="group relative rounded-[1.5rem] p-1 border border-white/10 bg-white/[0.02] shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition-all duration-400 hover:border-[#79b8a7]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#79b8a7] cursor-pointer text-left"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[calc(1.5rem-0.25rem)] bg-black/50">
                <Image
                  src={src}
                  alt={`${projectTitle} — Hình ảnh ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110f]/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90" />

                <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white/85 backdrop-blur-md">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <span className="pointer-events-none absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full border border-[#79b8a7]/40 bg-[#07110f]/80 text-[#79b8a7] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  <ZoomIn className="size-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal (portaled to document.body to sit above z-50 SiteHeader) */}
      {activeIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Xem hình ảnh dự án ${projectTitle}`}
            className="fixed inset-0 z-[100] flex flex-col bg-[#040a09]/95 backdrop-blur-md"
            onClick={close}
          >
            {/* Top bar */}
            <div
              className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3.5 sm:px-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0">
                <p className="truncate font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-[#f2f5f3]">
                  {projectTitle}
                </p>
                <p className="font-mono text-[11px] text-[#79b8a7]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Đóng trình xem ảnh"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#79b8a7] hover:text-[#79b8a7] cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Center Image Stage */}
            <div className="relative flex flex-1 items-center justify-center px-4 py-6 sm:px-16">
              {total > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    prev()
                  }}
                  aria-label="Ảnh trước"
                  className="absolute left-3 sm:left-6 z-10 inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-[#07110f]/80 text-white backdrop-blur-md transition-all hover:border-[#79b8a7] hover:bg-[#79b8a7] hover:text-[#07110f] cursor-pointer"
                >
                  <ChevronLeft className="size-5" />
                </button>
              )}

              <div
                className="relative h-[68vh] w-full max-w-5xl"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={images[activeIndex]}
                  alt={`${projectTitle} — Hình ảnh ${activeIndex + 1}`}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>

              {total > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    next()
                  }}
                  aria-label="Ảnh tiếp theo"
                  className="absolute right-3 sm:right-6 z-10 inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-[#07110f]/80 text-white backdrop-blur-md transition-all hover:border-[#79b8a7] hover:bg-[#79b8a7] hover:text-[#07110f] cursor-pointer"
                >
                  <ChevronRight className="size-5" />
                </button>
              )}
            </div>

            {/* Bottom Thumbnail Strip */}
            {total > 1 && (
              <div
                className="border-t border-white/10 px-4 py-3 sm:px-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mx-auto flex max-w-4xl items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1">
                  {images.map((src, idx) => (
                    <button
                      key={`thumb-${src}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Chọn ảnh ${idx + 1}`}
                      className={cn(
                        "relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer",
                        activeIndex === idx
                          ? "border-[#79b8a7] opacity-100 scale-105"
                          : "border-transparent opacity-45 hover:opacity-80"
                      )}
                    >
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>,
          document.body
        )}
    </section>
  )
}
