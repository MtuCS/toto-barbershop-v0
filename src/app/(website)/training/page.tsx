import { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { MarketingPageShell } from "@/components/website/marketing-page-shell";
import { Breadcrumbs } from "@/components/website/breadcrumbs";
import { TrainingForm } from "@/components/website/training-form";
import {
  TrainingPillarsGrid,
  CareerRevealBlock,
  TrainingFaqAccordion,
  type TrainingFaqItem,
} from "@/components/website/training-sections";
import { getFaqs, getSettings } from "@/lib/api";
import { resolveWebsiteVisual } from "@/lib/website-visuals";

export const metadata: Metadata = {
  title: "Đào tạo nghề Barber thực chiến | ToTo Barbershop",
  description:
    "Cắt có nghề - Làm có gu - Đứng ghế có chất. Học nghề Barber thực chiến 1 kèm 1 tại ToTo Barbershop 85 Đồng Đen, Tân Bình.",
  alternates: {
    canonical: "https://totobarbershop.vn/training",
  },
};

const MESSENGER_CONSULT_URL =
  "https://m.me/totobarbershopHCM?text=" +
  encodeURIComponent(
    "Chào ToTo Barbershop, mình muốn nhận tư vấn về khóa học nghề Barber tại 85 Đồng Đen!"
  );

export default async function TrainingPage() {
  const [settings, allFaqs] = await Promise.all([getSettings(), getFaqs()]);
  const trainingHeroImage = resolveWebsiteVisual(settings, "trainingHeroImage");
  const trainingCareerImage = resolveWebsiteVisual(settings, "trainingCareerImage");
  const trainingInstructorImage = resolveWebsiteVisual(settings, "trainingInstructorImage");
  const trainingFaqs: TrainingFaqItem[] = (Array.isArray(allFaqs) ? allFaqs : [])
    .filter(
      (item) =>
        item?.category === "training" &&
        typeof item?.question === "string" &&
        typeof item?.answer === "string" &&
        item.question.trim() &&
        item.answer.trim()
    )
    .sort((a, b) => Number(a?.order ?? 0) - Number(b?.order ?? 0))
    .map((item) => ({
      question: item.question.trim(),
      answer: item.answer.trim(),
    }));

  return (
    <MarketingPageShell className="bg-[#07110f] text-[#f2f5f3]">
      <div className="mx-auto max-w-[1400px] px-5 pt-6 md:px-8">
        <Breadcrumbs items={[{ label: "Đào Tạo" }]} />
      </div>

      {/* ===================================================================== */}
      {/* 1. HEADER INTRO & MEDIA SHOWCASE FRAME (Đồng bộ 2 cột với Dịch Vụ) */}
      {/* ===================================================================== */}
      <section className="relative px-5 pt-8 pb-12 md:px-8 md:pt-10 md:pb-16 border-b border-white/10 bg-[#07110f] overflow-hidden">
        {/* Subtle ambient light orb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 size-[32rem] rounded-full bg-[#79b8a7]/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column (Editorial Typography & Pill CTA) */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="mb-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#79b8a7]/30 bg-[#79b8a7]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#79b8a7] backdrop-blur-md">
                  Đào Tạo Nghề Barber
                </span>
              </div>

              <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.28] sm:leading-[1.25] text-balance">
                <span className="block sm:inline-block">
                  CẮT CÓ NGHỀ<span className="hidden sm:inline"> -</span>
                </span>{" "}
                <span className="block sm:inline-block">
                  LÀM CÓ GU<span className="hidden sm:inline"> -</span>
                </span>{" "}
                <span className="block sm:inline-block">ĐỨNG GHẾ CÓ CHẤT.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/70 font-sans text-balance">
                Cùng bạn qua từng đường kéo thật, từng kỹ năng thật, để tự tin
                bước ra với màu sắc của riêng mình.
              </p>

              {/* Primary Pill CTA -> Messenger Consultation */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={MESSENGER_CONSULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Nhận tư vấn khóa học nghề Barber qua Messenger ToTo Barbershop"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#79b8a7] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-[#07110f] transition-all duration-300 hover:bg-[#68a494] hover:shadow-[0_0_25px_rgba(121,184,167,0.35)] active:scale-95"
                >
                  <MessageCircle className="size-4" />
                  <span>NHẬN TƯ VẤN</span>
                  <ArrowUpRight className="size-4 stroke-[2.5] transition-transform duration-300 group-hover:rotate-45" />
                </a>
              </div>
            </div>

            {/* Right Column (Double-Bezel Showcase Frame đồng bộ trang Dịch Vụ) */}
            <div className="lg:col-span-5">
              <div className="group relative rounded-[2rem] p-1.5 border border-white/10 bg-white/[0.02] shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-sm transition-all duration-500 hover:border-[#79b8a7]/40">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[calc(2rem-0.375rem)] border border-white/5 bg-black/60">
                  <Image
                    src={trainingHeroImage}
                    alt="Đào tạo nghề Barber thực chiến tại ToTo Barbershop"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07110f]/90 via-black/40 to-black/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. TRIẾT LÝ ĐÀO TẠO (3 THẬT) */}
      {/* ===================================================================== */}
      <section className="relative px-5 py-12 md:px-8 md:py-16 border-b border-white/10 bg-[#07110f] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[460px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2f7a68]/15 blur-[120px]"
        />

        <div className="mx-auto max-w-[1400px]">
          <div className="text-center max-w-5xl mx-auto mb-10">
            <div className="flex justify-center mb-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#79b8a7]/30 bg-[#79b8a7]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#79b8a7] backdrop-blur-md">
                Triết Lý Đào Tạo
              </span>
            </div>
            <h2 className="font-sans text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.25] text-center">
              <span className="hidden sm:inline whitespace-nowrap">
                3 THẬT:{" "}
              </span>
              <span className="block sm:inline whitespace-nowrap">
                HỌC THẬT<span className="hidden sm:inline"> -</span>
              </span>{" "}
              <span className="block sm:inline whitespace-nowrap">
                TÓC THẬT - CHẤT THẬT.
              </span>
            </h2>
            <p className="mt-5 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed text-white/65 font-sans text-balance">
              Tại ToTo, mọi thứ đều đi từ thực tế để rèn luyện nên những “tay
              kéo” vững nghề.
            </p>
          </div>

          <TrainingPillarsGrid />
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. LỘ TRÌNH & CƠ HỘI */}
      {/* ===================================================================== */}
      <section className="relative px-5 py-12 md:px-8 md:py-16 border-b border-white/10 bg-[#07110f]">
        <div className="mx-auto max-w-[1400px]">
          <CareerRevealBlock careerImage={trainingCareerImage} />
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. FAQs (MẤY ĐIỀU ANH EM HAY THẮC MẮC) */}
      {/* ===================================================================== */}
      <section className="relative px-5 py-12 md:px-8 md:py-16 border-b border-white/10 bg-[#07110f]">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <div className="mb-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#79b8a7]/30 bg-[#79b8a7]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#79b8a7] backdrop-blur-md">
                  Giải Đáp Thực Tế
                </span>
              </div>
              <h2 className="font-sans text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.25] text-balance">
                <span className="inline-block">MẤY ĐIỀU ANH EM</span>{" "}
                <span className="inline-block">HAY THẮC MẮC</span>
              </h2>
              <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-white/65 font-sans text-balance">
                Những câu hỏi thực tế nhất từ anh em mới bắt đầu tìm hiểu nghề
                tóc tại ToTo Barbershop.
              </p>
            </div>

            <div className="lg:col-span-7">
              <TrainingFaqAccordion faqs={trainingFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. ĐĂNG KÝ TƯ VẤN (FORM + ẢNH DOUBLE-BEZEL) */}
      {/* ===================================================================== */}
      <section
        id="dang-ky-truc-tiep"
        className="relative scroll-mt-20 px-5 py-14 md:px-8 md:py-20 bg-gradient-to-b from-[#07110f] via-[#091a16]/40 to-[#07110f]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#79b8a7]/10 blur-[120px]"
        />

        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Cột trái: Form Đăng Ký (Double-Bezel) */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[2rem] p-1.5 border border-white/10 bg-white/[0.02] shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-sm transition-all duration-500 hover:border-[#79b8a7]/40">
                <div className="relative overflow-hidden rounded-[calc(2rem-0.375rem)] bg-[#07110f]/95 p-6 sm:p-8 lg:p-10 backdrop-blur-md">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(121,184,167,0.12),transparent_65%)]"
                  />

                  <div className="relative z-10">
                    <div className="mb-4">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#79b8a7]/30 bg-[#79b8a7]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#79b8a7] backdrop-blur-md">
                        Đăng Ký Tư Vấn
                      </span>
                    </div>

                    <h2 className="font-sans text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.25] text-balance">
                      <span className="inline-block">BẮT ĐẦU HÀNH TRÌNH</span>{" "}
                      <span className="inline-block">CẦM KÉO CÙNG TOTO</span>
                    </h2>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/65 font-sans text-balance">
                      Không cần hoa mỹ, hãy ghé 85 Đồng Đen thử tay kéo và trò
                      chuyện trực tiếp cùng tụi tôi.
                    </p>

                    <div className="mt-8">
                      <TrainingForm />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cột phải: Hình ảnh /images/instructor.png (Double-Bezel) */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[2rem] p-1.5 border border-white/10 bg-white/[0.02] shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-sm transition-all duration-500 hover:border-[#79b8a7]/40">
                <div className="relative aspect-square w-full overflow-hidden rounded-[calc(2rem-0.375rem)] border border-white/5 bg-black/60">
                  <Image
                    src={trainingInstructorImage}
                    alt="Đào tạo học viên Barber thực chiến tại ToTo Barbershop 85 Đồng Đen"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingPageShell>
  );
}
