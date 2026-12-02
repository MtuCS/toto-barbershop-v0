"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
} from "motion/react";
import {
  Scissors,
  Users,
  Sparkles,
  Compass,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";

const PILLARS = [
  {
    title: "Kèm sát 1 kèm 1",
    description:
      "Thợ chính đồng hành và theo dõi học viên trên từng góc kéo, đường cạo.",
    icon: Users,
    craftNote: "Đồng hành sát sao",
    featured: false,
  },
  {
    title: "Thực chiến đến nơi đến chốn",
    description:
      "Không lý thuyết suông. Trải qua đa dạng chất tóc, tích lũy kinh nghiệm qua từng ca khó để tay kéo ngày càng vững vàng.",
    icon: Scissors,
    craftNote: "Thực hành tóc thật",
    featured: true,
  },
  {
    title: "Hiểu dáng, rõ gu",
    description:
      "Học cách nhìn dáng mặt, hiểu chất tóc để tư vấn đúng kiểu phù hợp.",
    icon: Sparkles,
    craftNote: "Thẩm mỹ form tóc",
    featured: false,
  },
  {
    title: "Tư duy làm nghề",
    description:
      "Rèn sự chỉn chu, cách đối nhân xử thế với khách và tác phong người thợ trưởng thành.",
    icon: Compass,
    craftNote: "Tác phong người thợ",
    featured: false,
  },
] as const;

export const TRAINING_FAQS = [
  {
    question:
      "Tôi chưa từng cầm kéo, bắt đầu từ con số 0 có học được không?",
    answer:
      "Được chứ. Ở ToTo không quan trọng bạn bắt đầu từ đâu, mà là thái độ của bạn với nghề thế nào. Tụi mình sẽ hướng dẫn từ cách cầm kéo, thế đứng, cách chia tóc... từ những bước căn bản nhất. Chỉ cần bạn chịu khó, tụi mình sẵn sàng chỉ hết lòng.",
  },
  {
    question: "Mất bao lâu thì tôi có thể tự tin ra nghề và cắt được?",
    answer:
      "Trung bình từ 4 - 6 tháng là anh em đã nắm vững kỹ thuật để đứng ghế. Nhưng nhanh hay chậm còn tùy thuộc vào độ nhạy và sự chăm chỉ thực hành của mỗi người. ToTo không ép tiến độ để đuổi học viên ra sớm, tụi mình đồng hành đến khi nào tay nghề bạn thật sự cứng cáp mới thôi.",
  },
  {
    question:
      "Trong lúc học, tôi được thực hành trên tóc thật như thế nào?",
    answer:
      "Sau khi qua giai đoạn làm quen tay trên đầu manocanh, bạn sẽ được đi thực tế ngay tại các buổi cắt tóc miễn phí hàng tuần, các chương trình thiện nguyện và làm mẫu trực tiếp tại tiệm dưới sự kèm cặp 1-1 của thợ chính. Va chạm với càng nhiều chất tóc khó, bạn càng mau lớn.",
  },
  {
    question: "Chi phí học nghề có phát sinh thêm khoản nào nữa không?",
    answer:
      "Học phí tại ToTo là trọn gói cho toàn bộ quá trình học. Riêng về bộ đồ nghề (tông đơ, kéo, lược...), tụi mình sẽ tư vấn để bạn tự trang bị một bộ dụng cụ riêng vừa vặn với tay mình nhất. Đồ nghề đi theo mình cả đời, tự tay chọn lựa vẫn luôn có ý nghĩa hơn.",
  },
  {
    question: "Học xong có chắc chắn được giữ lại tiệm làm việc không?",
    answer:
      "Cánh cửa ToTo luôn mở rộng cho những người anh em cùng tần số. Nếu sau khóa học, tay kéo của bạn đã vững, tính tình đàng hoàng, thương khách và hợp với văn hóa của tiệm, tụi mình rất vui mừng nếu bạn chọn ở lại và đi đường dài cùng anh em.",
  },
] as const;

function PillarCard({
  pillar,
  index,
}: {
  pillar: (typeof PILLARS)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlightBg = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, rgba(121, 184, 167, 0.18), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const Icon = pillar.icon;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative flex h-full flex-col rounded-[2rem] p-1.5 transition-all duration-500",
        pillar.featured
          ? "border border-[#79b8a7]/45 bg-gradient-to-b from-[#79b8a7]/15 via-white/[0.02] to-transparent shadow-[0_0_35px_rgba(121,184,167,0.08)] hover:border-[#79b8a7]/75 hover:shadow-[0_25px_50px_rgba(121,184,167,0.18)]"
          : "border border-white/10 bg-white/[0.02] hover:border-[#79b8a7]/40 hover:shadow-[0_25px_50px_rgba(0,0,0,0.6)]"
      )}
    >
      {/* Interactive Cursor Spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlightBg }}
      />

      {/* Inner Concentric Core (Double-Bezel Architecture) */}
      <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[calc(2rem-0.375rem)] bg-[#07110f]/95 p-6 backdrop-blur-md">
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(121,184,167,0.14)_0%,rgba(121,184,167,0.03)_45%,transparent_70%)] transition-opacity duration-500",
            pillar.featured
              ? "opacity-60 group-hover:opacity-100"
              : "opacity-0 group-hover:opacity-100"
          )}
        />

        <div className="relative z-10">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div
              className={cn(
                "flex size-11 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-105 group-hover:border-[#79b8a7]/60 group-hover:bg-[#79b8a7]/20",
                pillar.featured
                  ? "border-[#79b8a7]/45 bg-[#79b8a7]/15 text-[#79b8a7]"
                  : "border-[#2f7a68]/35 bg-[#2f7a68]/15 text-[#79b8a7]"
              )}
            >
              <Icon className="size-5" strokeWidth={1.5} />
            </div>

            <span className="rounded-full border border-[#79b8a7]/30 bg-[#79b8a7]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#79b8a7]">
              {pillar.craftNote}
            </span>
          </div>

          <h3 className="font-sans text-base md:text-lg font-extrabold uppercase leading-snug tracking-tight text-[#f2f5f3] transition-colors group-hover:text-white">
            {pillar.title}
          </h3>

          <p className="mt-3 text-xs sm:text-sm leading-relaxed text-white/65 font-sans">
            {pillar.description}
          </p>
        </div>

        {/* Bottom Progress Accent Line */}
        <div className="relative z-10 mt-7 pt-2">
          <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              aria-hidden="true"
              className={cn(
                "h-full w-full origin-left bg-gradient-to-r from-[#2f7a68] via-[#79b8a7] to-[#b9e0d5] transition-transform duration-500 ease-out group-hover:scale-x-100",
                pillar.featured ? "scale-x-[0.35]" : "scale-x-[0.15]"
              )}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function TrainingPillarsGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {PILLARS.map((pillar, index) => (
        <PillarCard key={pillar.title} pillar={pillar} index={index} />
      ))}
    </div>
  );
}

export interface TrainingFaqItem {
  question: string;
  answer: string;
}

export function CareerRevealBlock({
  careerImage = "/images/ourshop-5.jpg",
}: {
  careerImage?: string;
} = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      )}
    >
      {/* Left Narrative */}
      <div className="lg:col-span-6">
        <div className="mb-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#79b8a7]/30 bg-[#79b8a7]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#79b8a7] backdrop-blur-md">
            Lộ Trình &amp; Cơ Hội
          </span>
        </div>

        <h2 className="font-sans text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold uppercase tracking-tight text-[#f2f5f3] leading-[1.25] text-balance">
          <span className="inline-block">HỢP GU, CÙNG NHÀ,</span>{" "}
          <span className="inline-block">ĐI ĐƯỜNG DÀI.</span>
        </h2>

        <div className="mt-5 flex items-center gap-3">
          <span className="h-[2px] w-16 bg-gradient-to-r from-[#79b8a7] to-transparent" />
        </div>

        <p className="mt-5 max-w-[60ch] text-sm sm:text-base leading-relaxed text-white/70 font-sans">
          Học nghề suy cho cùng là để kiếm một cái nghề đàng hoàng và một chốn
          để dung thân. Những anh em nào vững tay kéo, tâm sáng và cùng chung
          nhịp sống với ToTo, cánh cửa đứng ghế chính thức luôn rộng mở.
        </p>

        {/* Hairline-divided values */}
        <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-7 sm:grid-cols-3">
          <div>
            <dt className="font-sans text-sm sm:text-base font-bold uppercase tracking-tight text-[#79b8a7]">
              Vững tay kéo
            </dt>
            <dd className="mt-1.5 text-xs sm:text-sm leading-relaxed text-white/65 font-sans">
              Làm chủ kỹ thuật cắt, cạo, tạo kiểu thực tế tại ghế.
            </dd>
          </div>
          <div className="sm:border-l sm:border-white/10 sm:pl-6">
            <dt className="font-sans text-sm sm:text-base font-bold uppercase tracking-tight text-[#79b8a7]">
              Tâm sáng
            </dt>
            <dd className="mt-1.5 text-xs sm:text-sm leading-relaxed text-white/65 font-sans">
              Chỉn chu, đàng hoàng và tử tế với từng vị khách.
            </dd>
          </div>
          <div className="sm:border-l sm:border-white/10 sm:pl-6">
            <dt className="font-sans text-sm sm:text-base font-bold uppercase tracking-tight text-[#79b8a7]">
              Cùng nhịp sống
            </dt>
            <dd className="mt-1.5 text-xs sm:text-sm leading-relaxed text-white/65 font-sans">
              Cơ hội đứng ghế chính thức, gắn bó lâu dài tại ToTo.
            </dd>
          </div>
        </dl>
      </div>

      {/* Right Candid Photo (Double-Bezel Frame đồng bộ Services) */}
      <figure className="lg:col-span-6">
        <div className="group relative rounded-[2rem] p-1.5 border border-white/10 bg-white/[0.02] shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-sm transition-all duration-500 hover:border-[#79b8a7]/40">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[calc(2rem-0.375rem)] border border-white/5 bg-black/60">
            <Image
              src={careerImage || "/images/ourshop-5.jpg"}
              alt="Anh em thợ cạo và học viên ToTo Barbershop"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110f]/60 via-transparent to-transparent" />
          </div>
        </div>
      </figure>
    </div>
  );
}

export function TrainingFaqAccordion({
  faqs,
}: {
  faqs?: TrainingFaqItem[];
} = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = faqs && faqs.length > 0 ? faqs : TRAINING_FAQS;

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="divide-y divide-white/10 border-y border-white/10">
        {items.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `training-faq-panel-${idx}`;
          const buttonId = `training-faq-btn-${idx}`;

          return (
            <div key={faq.question} className="transition-colors duration-300">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleIndex(idx)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#79b8a7]/60"
                >
                  <span
                    className={cn(
                      "font-sans text-sm sm:text-base md:text-lg font-semibold leading-snug transition-colors",
                      isOpen
                        ? "text-[#79b8a7]"
                        : "text-[#f2f5f3] group-hover:text-[#79b8a7]"
                    )}
                  >
                    {faq.question}
                  </span>

                  {/* Plus (+) rotates into Minus (x) */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                      isOpen
                        ? "border-[#79b8a7] bg-[#79b8a7] text-[#07110f]"
                        : "border-white/15 bg-white/[0.03] text-[#79b8a7] group-hover:border-[#79b8a7]/50"
                    )}
                  >
                    <Plus
                      className={cn(
                        "size-4 transition-transform duration-300 ease-out",
                        isOpen ? "rotate-45" : "rotate-0"
                      )}
                      strokeWidth={2}
                    />
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <div className="pb-5 pr-12">
                    <p className="max-w-[65ch] text-sm leading-relaxed text-white/65 sm:text-base font-sans">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
