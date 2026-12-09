import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MessageCircle } from "lucide-react"
import { MarketingPageShell } from "@/components/website/marketing-page-shell"
import { Breadcrumbs } from "@/components/website/breadcrumbs"
import { BeyondBarberGrid } from "@/components/website/beyond-barber-grid"
import { getSettings, getStories } from "@/lib/api"
import { resolveWebsiteVisual } from "@/lib/website-visuals"
import {
  buildGeneralBeyondMessengerUrl,
  resolveBeyondProjects,
} from "@/lib/beyond-the-barber"

export const metadata: Metadata = {
  title: "TOTO Merch & Co. — Beyond The Barber | ToTo Barbershop",
  description:
    "Khám phá các dự án merchandise và hoạt động cộng đồng của ToTo Barbershop: áo thiện nguyện, chạy bộ, bóng đá, bộ sưu tập mùa lễ hội và dự án hợp tác thương hiệu.",
  alternates: {
    canonical: "https://totobarbershop.vn/merchandise",
  },
}

export default async function MerchandisePage() {
  const [stories, settings] = await Promise.all([getStories(), getSettings()])
  const heroImage = resolveWebsiteVisual(settings, "merchandiseHeroImage")
  const { projects } = resolveBeyondProjects(stories)
  const messengerUrl = buildGeneralBeyondMessengerUrl()

  return (
    <MarketingPageShell className="bg-[#07110f] text-[#f2f5f3]">
      <div className="mx-auto max-w-[1400px] px-5 pt-6 md:px-8">
        <Breadcrumbs items={[{ label: "TOTO Merch & Co." }]} />
      </div>

      {/* ===================================================================== */}
      {/* 1. UNIFIED EDITORIAL HERO (1 Tiêu đề chính + 1 Subtitle duy nhất)     */}
      {/* ===================================================================== */}
      <section className="relative overflow-hidden bg-[#07110f] px-5 pb-10 pt-8 md:px-8 md:pb-14 md:pt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 size-[32rem] rounded-full bg-[#79b8a7]/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Single Clear Page Hierarchy */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="mb-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#79b8a7]/30 bg-[#79b8a7]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#79b8a7] backdrop-blur-md">
                  Projects &amp; Merchandise
                </span>
              </div>

              <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.28] sm:leading-[1.25] text-balance">
                <span className="block sm:inline-block">TOTO BEYOND</span>{" "}
                <span className="block sm:inline-block text-[#79b8a7]">
                  THE BARBER.
                </span>
              </h1>

              <p className="mt-5 max-w-[56ch] font-sans text-base sm:text-lg leading-relaxed text-white/70 text-pretty">
                Các dự án merchandise và hoạt động cộng đồng của ToTo — từ áo
                thiện nguyện, chạy bộ, bóng đá đến các bộ sưu tập theo mùa lễ
                hội và dự án hợp tác thương hiệu.
              </p>

              {/* Single Focused Button-in-Button CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Nhắn tin Messenger kết nối dự án với ToTo Barbershop"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#79b8a7] py-2 pl-6 pr-2 text-xs font-bold uppercase tracking-wider text-[#07110f] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#68a494] hover:shadow-[0_0_28px_rgba(121,184,167,0.35)] active:scale-[0.98]"
                >
                  <MessageCircle className="size-4 shrink-0" />
                  <span>KẾT NỐI DỰ ÁN</span>
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#07110f]/15 text-[#07110f] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:bg-[#07110f]/25">
                    <ArrowUpRight className="size-4 stroke-[2.5]" />
                  </span>
                </a>
              </div>
            </div>

            {/* Right Column: Double-Bezel Showcase Frame */}
            <div className="lg:col-span-5">
              <div className="group relative rounded-[2rem] border border-white/10 bg-white/[0.02] p-1.5 shadow-[0_25px_60px_rgba(0,0,0,0.8)] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#79b8a7]/40">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[calc(2rem-0.375rem)] border border-white/5 bg-black/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <Image
                    src={heroImage}
                    alt="TOTO Beyond The Barber — Dự án cộng đồng và Merchandise ToTo Barbershop"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110f]/75 via-black/20 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. PROJECT INDEX BAR & EDITORIAL GRID (Không lặp lại H2/Pill)         */}
      {/* ===================================================================== */}
      <section
        id="beyond-the-barber"
        aria-label="Danh sách dự án TOTO Beyond The Barber"
        className="relative scroll-mt-20 border-b border-white/10 bg-[#07110f] px-5 pb-16 pt-4 md:px-8 md:pb-24 md:pt-6"
      >
        <div className="mx-auto max-w-[1400px]">
          <BeyondBarberGrid projects={projects} />
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. KHỐI CHỐT CTA ĐỒNG HÀNH & HỢP TÁC (Đồng bộ cuối trang Dịch Vụ)     */}
      {/* ===================================================================== */}
      <section className="relative bg-gradient-to-b from-[#07110f] via-[#091a16]/40 to-[#07110f] px-5 py-16 text-center md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#79b8a7]/30 bg-[#79b8a7]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#79b8a7] backdrop-blur-md">
              Đồng Hành &amp; Hợp Tác
            </span>
          </div>

          <h2 className="font-sans text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#f2f5f3] leading-[1.25] text-balance">
            Quan tâm dự án hay muốn hợp tác cùng ToTo?
          </h2>

          <p className="mx-auto mt-5 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-white/65 text-balance">
            Dù là tham gia buổi chạy bộ cuối tuần, đóng góp áo thiện nguyện hay
            bắt tay thực hiện một dự án mới — tụi mình luôn sẵn sàng trò chuyện.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nhắn tin Messenger trao đổi dự án với ToTo Barbershop"
              className="group inline-flex items-center gap-3 rounded-full bg-[#79b8a7] py-2 pl-7 pr-2 text-xs font-bold uppercase tracking-wider text-[#07110f] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#68a494] hover:shadow-[0_0_25px_rgba(121,184,167,0.35)] active:scale-[0.98]"
            >
              <MessageCircle className="size-4" />
              <span>NHẮN MESSENGER</span>
              <span className="flex size-8 items-center justify-center rounded-full bg-[#07110f]/15 text-[#07110f] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <ArrowUpRight className="size-4 stroke-[2.5]" />
              </span>
            </a>

            <Link
              href="#footer"
              aria-label="Xem địa chỉ và ghé ToTo Barbershop"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#79b8a7] hover:bg-[#79b8a7]/10 hover:text-[#79b8a7] active:scale-[0.98]"
            >
              <span>GHÉ TOTO</span>
              <ArrowUpRight className="size-4 stroke-[2.5] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:rotate-45" />
            </Link>
          </div>
        </div>
      </section>
    </MarketingPageShell>
  )
}
