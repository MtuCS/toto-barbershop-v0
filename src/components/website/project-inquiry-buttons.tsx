"use client"

import { ArrowUpRight, MessageCircle, Copy, Check } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import {
  buildProjectInquiryMessage,
  buildProjectMessengerUrl,
  TOTO_ZALO_URL,
} from "@/lib/beyond-the-barber"
import { cn } from "@/lib/utils"

interface ProjectInquiryButtonsProps {
  projectTitle: string
  className?: string
  primaryLabel?: string
}

export function ProjectInquiryButtons({
  projectTitle,
  className,
  primaryLabel = "QUAN TÂM DỰ ÁN NÀY",
}: ProjectInquiryButtonsProps) {
  const [copiedZalo, setCopiedZalo] = useState(false)
  const messengerUrl = buildProjectMessengerUrl(projectTitle)
  const inquiryMessage = buildProjectInquiryMessage(projectTitle)

  const handleZaloClick = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(inquiryMessage).catch(() => {})
      setCopiedZalo(true)
      setTimeout(() => setCopiedZalo(false), 2600)
      toast.success(
        "Đã sao chép tên dự án! Anh chỉ cần dán vào khung chat Zalo nhé."
      )
    }
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <a
        href={messengerUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Nhắn Messenger quan tâm dự án ${projectTitle}`}
        className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#79b8a7] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#07110f] transition-all duration-300 hover:bg-[#68a494] hover:shadow-[0_0_25px_rgba(121,184,167,0.35)] active:scale-95"
      >
        <MessageCircle className="size-4" />
        <span>{primaryLabel}</span>
        <ArrowUpRight className="size-4 stroke-[2.5] transition-transform duration-300 group-hover:rotate-45" />
      </a>

      <a
        href={TOTO_ZALO_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleZaloClick}
        aria-label={`Nhắn Zalo quan tâm dự án ${projectTitle}`}
        className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:border-[#79b8a7] hover:bg-[#79b8a7]/10 hover:text-[#79b8a7] active:scale-95"
      >
        {copiedZalo ? (
          <Check className="size-3.5 text-[#79b8a7]" />
        ) : (
          <Copy className="size-3.5 opacity-75" />
        )}
        <span>{copiedZalo ? "ĐÃ COPY · MỞ ZALO" : "NHẮN ZALO"}</span>
        <ArrowUpRight className="size-4 stroke-[2.25] transition-transform duration-300 group-hover:rotate-45" />
      </a>
    </div>
  )
}
