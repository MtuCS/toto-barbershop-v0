"use client"

import { useState } from "react"
import { toast } from "sonner"
import { isValidPhone } from "@/lib/validation"
import { Loader2, ArrowUpRight, User, Phone, CheckCircle2 } from "lucide-react"

export function TrainingForm() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})

  return (
    <form
      noValidate
      className="space-y-5"
      onSubmit={async (event) => {
        event.preventDefault()
        const formEl = event.currentTarget
        const form = new FormData(formEl)
        const name = String(form.get("name") || "").trim()
        const phone = String(form.get("phone") || "").trim()

        const nextErrors: { name?: string; phone?: string } = {}
        if (!name) {
          nextErrors.name = "Vui lòng nhập họ và tên của bạn."
        }
        if (!phone) {
          nextErrors.phone = "Vui lòng nhập số điện thoại liên hệ."
        } else if (!isValidPhone(phone)) {
          nextErrors.phone = "Số điện thoại cần đủ 10 chữ số hợp lệ."
        }

        if (nextErrors.name || nextErrors.phone) {
          setErrors(nextErrors)
          return
        }

        setErrors({})
        setLoading(true)
        try {
          const cleanPhone = phone.replace(/\s+/g, "")
          const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL || "/api"}/messages`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                name,
                phone: cleanPhone,
                email: `${cleanPhone}@hocvien.totobarbershop.vn`,
                subject: "Đăng ký tư vấn học nghề Barber",
                message: `Học viên ${name} (${cleanPhone}) đăng ký nhận tư vấn trực tiếp tại 85 Đồng Đen từ trang Đào tạo.`,
              }),
            }
          )

          if (!res.ok) throw new Error("Gửi thông tin đăng ký thất bại.")

          setSubmitted(true)
          toast.success(
            "Đã gửi thông tin. Anh em ToTo sẽ liên hệ lại với bạn sớm nhất."
          )
          formEl.reset()
          setTimeout(() => setSubmitted(false), 5000)
        } catch (error: any) {
          toast.error(
            error.message || "Chưa gửi được thông tin. Vui lòng thử lại sau ít phút."
          )
        } finally {
          setLoading(false)
        }
      }}
    >
      {/* Trường 1: Họ tên */}
      <div className="grid gap-2 text-left">
        <label
          htmlFor="training-name"
          className="text-sm font-medium text-[#f2f5f3] font-sans"
        >
          Họ tên
        </label>
        <div className="group/input relative">
          <User
            strokeWidth={1.5}
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/45 transition-colors duration-300 group-focus-within/input:text-[#79b8a7]"
          />
          <input
            id="training-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ví dụ: Nguyễn Minh Tuấn"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "training-name-error" : undefined}
            onChange={() => {
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
            }}
            className="h-12 w-full rounded-xl border border-white/15 bg-[#07110f]/90 pl-11 pr-4 text-sm font-medium text-[#f2f5f3] outline-none transition-all duration-300 placeholder:text-white/40 hover:border-white/30 focus:border-[#79b8a7] focus:ring-3 focus:ring-[#79b8a7]/20"
          />
        </div>
        {errors.name && (
          <p id="training-name-error" className="text-xs font-medium text-[#ff8a80]">
            {errors.name}
          </p>
        )}
      </div>

      {/* Trường 2: Số điện thoại */}
      <div className="grid gap-2 text-left">
        <label
          htmlFor="training-phone"
          className="text-sm font-medium text-[#f2f5f3] font-sans"
        >
          Số điện thoại
        </label>
        <div className="group/input relative">
          <Phone
            strokeWidth={1.5}
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/45 transition-colors duration-300 group-focus-within/input:text-[#79b8a7]"
          />
          <input
            id="training-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="Ví dụ: 0918 437 797"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "training-phone-error" : undefined}
            onChange={() => {
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }))
            }}
            className="h-12 w-full rounded-xl border border-white/15 bg-[#07110f]/90 pl-11 pr-4 font-mono text-sm font-medium text-[#f2f5f3] outline-none transition-all duration-300 placeholder:font-sans placeholder:text-white/40 hover:border-white/30 focus:border-[#79b8a7] focus:ring-3 focus:ring-[#79b8a7]/20"
          />
        </div>
        {errors.phone && (
          <p id="training-phone-error" className="text-xs font-medium text-[#ff8a80]">
            {errors.phone}
          </p>
        )}
      </div>

      {/* Nút [Gửi thông tin] — Pill CTA đồng bộ Trang Dịch Vụ */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={loading}
          className="group relative flex h-13 w-full cursor-pointer items-center justify-center rounded-full bg-[#79b8a7] px-6 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#07110f] transition-all duration-300 hover:bg-[#68a494] hover:shadow-[0_0_25px_rgba(121,184,167,0.35)] active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60"
        >
          <span className="flex items-center gap-2 whitespace-nowrap">
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Đang gửi thông tin...
              </>
            ) : submitted ? (
              <>
                <CheckCircle2 className="size-4" />
                Đã gửi thông tin
              </>
            ) : (
              "Gửi thông tin"
            )}
          </span>

          <span className="absolute right-2 flex size-9 items-center justify-center rounded-full bg-[#07110f]/15 text-[#07110f] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#07110f]/25">
            <ArrowUpRight strokeWidth={2.5} className="size-4" />
          </span>
        </button>
      </div>
    </form>
  )
}
