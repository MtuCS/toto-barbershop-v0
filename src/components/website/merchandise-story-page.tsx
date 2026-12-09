import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, Images } from "lucide-react"
import type { MerchandiseStory, StoryBlock } from "@/types"
import { MarketingPageShell } from "@/components/website/marketing-page-shell"
import { Breadcrumbs } from "@/components/website/breadcrumbs"
import { ProjectInquiryButtons } from "@/components/website/project-inquiry-buttons"
import { ProjectGalleryLightbox } from "@/components/website/project-gallery-lightbox"
import {
  extractStoryAllImages,
  normalizeStoryBlocks,
  sanitizeStoryImageUrl,
} from "@/lib/beyond-the-barber"

export function MerchandiseStoryPage({
  story,
  nextStory,
}: {
  story: MerchandiseStory
  nextStory: MerchandiseStory | null
}) {
  const normalizedBlocks = normalizeStoryBlocks(story.blocks)
  const allGalleryImages = extractStoryAllImages(story)
  const coverSrc =
    sanitizeStoryImageUrl(story.heroImage || (story as any).image || "") ||
    "/images/merch-lifestyle.png"

  return (
    <MarketingPageShell className="bg-[#07110f] text-[#f2f5f3]">
      <div className="mx-auto max-w-[1400px] px-5 pt-6 md:px-8">
        <Breadcrumbs
          items={[
            { label: "TOTO Merch & Co.", href: "/merchandise" },
            { label: story.title },
          ]}
        />
      </div>

      {/* ===================================================================== */}
      {/* 1. PROJECT HERO 2 CỘT (Đồng bộ Double-Bezel với /services & /training) */}
      {/* ===================================================================== */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#07110f] px-5 pb-12 pt-6 md:px-8 md:pb-16 md:pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 size-[32rem] rounded-full bg-[#79b8a7]/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[1400px]">
          <div className="mb-6 flex items-center justify-between gap-4">
            <Link
              href="/merchandise"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/60 transition-colors hover:text-[#79b8a7]"
            >
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
              <span>Quay lại tất cả dự án</span>
            </Link>

            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#79b8a7]">
              / {String(story.order || 1).padStart(2, "0")}
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Info */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                {story.subtitle && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#79b8a7]/30 bg-[#79b8a7]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#79b8a7] backdrop-blur-md">
                    {story.subtitle}
                  </span>
                )}
                {allGalleryImages.length > 0 && (
                  <a
                    href="#thu-vien-anh"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-[11px] font-medium text-white/70 transition-colors hover:border-[#79b8a7]/45 hover:text-[#79b8a7]"
                  >
                    <Images className="size-3.5 text-[#79b8a7]" />
                    <span>{allGalleryImages.length} hình ảnh</span>
                  </a>
                )}
              </div>

              <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.28] sm:leading-[1.25] text-balance">
                {story.title}
              </h1>

              {story.manifesto && (
                <p className="mt-6 max-w-xl font-sans text-base sm:text-lg leading-relaxed text-white/75 text-pretty">
                  {story.manifesto}
                </p>
              )}

              <ProjectInquiryButtons
                projectTitle={story.title}
                className="mt-8"
              />
            </div>

            {/* Right Double-Bezel Cover */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[2rem] border border-white/10 bg-white/[0.02] p-1.5 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-sm transition-all duration-500 hover:border-[#79b8a7]/40">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[calc(2rem-0.375rem)] border border-white/5 bg-black/60">
                  <Image
                    src={coverSrc}
                    alt={`Hình ảnh cover dự án ${story.title}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110f]/50 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. THÔNG TIN & CÂU CHUYỆN DỰ ÁN (Dynamic Blocks)                      */}
      {/* ===================================================================== */}
      {normalizedBlocks.length > 0 && (
        <article className="px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-[1400px] space-y-12 md:space-y-16">
            {normalizedBlocks.map((block, index) => (
              <ProjectBlockSection
                key={String(block.id ?? index)}
                block={block}
                story={story}
                index={index}
              />
            ))}
          </div>
        </article>
      )}

      {/* ===================================================================== */}
      {/* 3. GALLERY HÌNH ẢNH DỰ ÁN + LIGHTBOX                                  */}
      {/* ===================================================================== */}
      <ProjectGalleryLightbox
        images={allGalleryImages}
        projectTitle={story.title}
      />

      {/* ===================================================================== */}
      {/* 4. DỰ ÁN TIẾP THEO & QUAY LẠI DANH SÁCH                               */}
      {/* ===================================================================== */}
      <section className="border-t border-white/10 bg-gradient-to-b from-[#07110f] via-[#091a16]/40 to-[#07110f] px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {nextStory && nextStory.slug !== story.slug ? (
              <div className="lg:col-span-8">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#79b8a7]">
                  Dự án tiếp theo
                </p>
                <Link
                  href={`/merchandise/${nextStory.slug}`}
                  className="group flex flex-col gap-5 rounded-[2rem] border border-white/10 bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:p-5 transition-all duration-400 hover:border-[#79b8a7]/45 hover:bg-white/[0.04]"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-black/50 sm:w-52">
                    <Image
                      src={
                        sanitizeStoryImageUrl(nextStory.heroImage || "") ||
                        "/images/merch-lifestyle.png"
                      }
                      alt={nextStory.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 208px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    {nextStory.subtitle && (
                      <span className="inline-block rounded-full border border-[#79b8a7]/30 bg-[#79b8a7]/10 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#79b8a7]">
                        {nextStory.subtitle}
                      </span>
                    )}
                    <h2 className="mt-2.5 font-sans text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.25] transition-colors group-hover:text-[#79b8a7]">
                      {nextStory.title}
                    </h2>
                    {nextStory.manifesto && (
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/60 font-sans">
                        {nextStory.manifesto}
                      </p>
                    )}
                    <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#79b8a7]">
                      <span>Khám phá dự án</span>
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </div>
            ) : null}

            <div
              className={
                nextStory && nextStory.slug !== story.slug
                  ? "lg:col-span-4 lg:pl-4"
                  : "lg:col-span-12 text-center"
              }
            >
              <p className="text-sm leading-relaxed text-white/65 font-sans">
                Xem thêm các hoạt động cộng đồng, áo thiện nguyện và bộ sưu tập
                khác của ToTo Barbershop.
              </p>
              <Link
                href="/merchandise"
                className="group mt-5 inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:border-[#79b8a7] hover:bg-[#79b8a7]/10 hover:text-[#79b8a7]"
              >
                <span>XEM TẤT CẢ DỰ ÁN</span>
                <ArrowUpRight className="size-4 stroke-[2.5] transition-transform duration-300 group-hover:rotate-45" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MarketingPageShell>
  )
}

function ProjectBlockSection({
  block,
  story,
  index,
}: {
  block: StoryBlock
  story: MerchandiseStory
  index: number
}) {
  const number = String(index + 1).padStart(2, "0")

  if (block.type === "quote" && block.body) {
    return (
      <section className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#79b8a7]/25 bg-[#0d1f1c]/70 p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
          <span
            aria-hidden="true"
            className="absolute inset-y-6 left-0 w-1 rounded-r-full bg-[#79b8a7]"
          />
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#79b8a7]">
            Thông điệp / {number}
          </p>
          <blockquote className="mt-4 font-sans text-xl sm:text-2xl lg:text-3xl font-bold leading-[1.4] tracking-tight text-[#f2f5f3] text-pretty">
            “{block.body}”
          </blockquote>
        </div>
      </section>
    )
  }

  if (block.type === "image" && block.image) {
    return (
      <figure className="mx-auto max-w-5xl">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.02] p-1.5 shadow-[0_25px_60px_rgba(0,0,0,0.65)]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[calc(2rem-0.375rem)] bg-black/50">
            <Image
              src={block.image}
              alt={block.heading || `Hình ảnh trong dự án ${story.title}`}
              fill
              sizes="(max-width: 1280px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        </div>
        {block.heading && (
          <figcaption className="mt-3 text-center text-xs sm:text-sm text-white/55 font-sans">
            {block.heading}
          </figcaption>
        )}
      </figure>
    )
  }

  if (block.type === "gallery" && block.images && block.images.length > 0) {
    const [leadImage, ...supportingImages] = block.images
    const sideImages = supportingImages.slice(0, 2)
    const trailingImages = supportingImages.slice(2)

    return (
      <section className="mx-auto max-w-5xl space-y-5">
        {block.heading && (
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-sans text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.25]">
              {block.heading}
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#79b8a7]">
              Bộ ảnh / {number}
            </span>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-12">
          <div
            className={
              sideImages.length > 0
                ? "relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/50 md:col-span-7 md:aspect-auto md:min-h-[360px]"
                : "relative aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/50 md:col-span-12"
            }
          >
            <Image
              src={leadImage}
              alt={block.heading || `Ảnh chính dự án ${story.title}`}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover"
            />
          </div>

          {sideImages.length > 0 && (
            <div
              className={`grid gap-4 md:col-span-5 ${
                sideImages.length === 1 ? "md:grid-rows-1" : "md:grid-rows-2"
              }`}
            >
              {sideImages.map((img, i) => (
                <div
                  key={`${img}-${i}`}
                  className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/50 md:aspect-auto md:min-h-[172px]"
                >
                  <Image
                    src={img}
                    alt={`Hình ảnh ${i + 2} của ${story.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {trailingImages.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {trailingImages.map((img, i) => (
              <div
                key={`${img}-trail-${i}`}
                className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/50"
              >
                <Image
                  src={img}
                  alt={`Hình ảnh phụ ${i + 4} của ${story.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </section>
    )
  }

  return (
    <section className="mx-auto grid max-w-5xl gap-4 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#79b8a7]">
          Thông tin / {number}
        </span>
      </div>
      <div className="md:col-span-9">
        {block.heading && (
          <h2 className="font-sans text-xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.28]">
            {block.heading}
          </h2>
        )}
        {block.body && (
          <p className="mt-4 max-w-[68ch] whitespace-pre-line font-sans text-sm sm:text-base leading-relaxed text-white/70">
            {block.body}
          </p>
        )}
      </div>
    </section>
  )
}
