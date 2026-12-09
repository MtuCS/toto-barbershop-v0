"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  ChevronDown,
  ChevronUp,
  ImageOff,
  Images,
  Loader2,
  RotateCcw,
  Save,
  UploadCloud,
  ExternalLink,
} from "lucide-react"
import { toast } from "sonner"
import { useAuthStore } from "@/store/auth-store"
import { useDataStore } from "@/store/data-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  WEBSITE_VISUAL_SLOTS,
  type VisualScope,
  type VisualSlotConfig,
  type VisualSlotKey,
} from "@/lib/website-visuals"
import type { WebsiteVisuals } from "@/types"

interface WebsiteVisualsManagerProps {
  scope?: VisualScope
  onPickFromMediaLibrary?: (onSelect: (url: string) => void) => void
  className?: string
  defaultExpanded?: boolean
}

const SCOPE_META: Record<
  VisualScope,
  { title: string; subtitle: string }
> = {
  all: {
    title: "Hình ảnh Website (/ , /services , /training , /merchandise)",
    subtitle:
      "Thay đổi hình nền, ảnh showcase đầu trang, ảnh thẻ dịch vụ, trang đào tạo và trang dự án trực tiếp từ Backend.",
  },
  home: {
    title: "Hình ảnh Trang Chủ (/)",
    subtitle: "Cập nhật ảnh Hero hiển thị ở trang chủ.",
  },
  services: {
    title: "Hình ảnh Trang Dịch Vụ (/services)",
    subtitle:
      "Cập nhật ảnh nền / showcase đầu trang Dịch vụ và ảnh 4 nhóm thẻ dịch vụ trên /services.",
  },
  training: {
    title: "Hình ảnh Trang Đào Tạo (/training)",
    subtitle:
      "Cập nhật ảnh showcase đầu trang Đào tạo, ảnh triển vọng nghề nghiệp và ảnh khối đăng ký tư vấn.",
  },
  merchandise: {
    title: "Hình ảnh Trang TOTO Merch & Co. (/merchandise)",
    subtitle:
      "Cập nhật ảnh showcase đầu trang TOTO Beyond The Barber & Merchandise.",
  },
}

const FILTER_TABS: { value: VisualScope; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "home", label: "Trang chủ" },
  { value: "services", label: "Trang Dịch vụ" },
  { value: "training", label: "Trang Đào tạo" },
  { value: "merchandise", label: "Merch & Dự án" },
]

function VisualPreview({
  src,
  alt,
  isCustom,
  aspectHint,
}: {
  src: string
  alt: string
  isCustom: boolean
  aspectHint: string
}) {
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    setHasError(false)
  }, [src])

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-neutral-200 bg-neutral-900">
      {!hasError && src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-neutral-400">
          <ImageOff className="size-6" />
          <span className="text-[11px]">Không tải được ảnh xem trước</span>
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-2 top-2 flex items-center justify-between gap-2">
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm ${
            isCustom
              ? "bg-emerald-600/90 text-white"
              : "bg-black/65 text-white/90"
          }`}
        >
          {isCustom ? "Đã tùy chỉnh" : "Mặc định"}
        </span>
        <span className="rounded bg-black/65 px-2 py-0.5 text-[10px] text-white/85 backdrop-blur-sm">
          {aspectHint}
        </span>
      </div>
    </div>
  )
}

export function WebsiteVisualsManager({
  scope = "all",
  onPickFromMediaLibrary,
  className = "",
  defaultExpanded = true,
}: WebsiteVisualsManagerProps) {
  const settings = useDataStore((s) => s.settings)
  const fetchSettings = useDataStore((s) => s.fetchSettings)
  const updateSettings = useDataStore((s) => s.updateSettings)
  const addMedia = useDataStore((s) => s.addMedia)

  const [activeFilter, setActiveFilter] = useState<VisualScope>(scope)
  const [expanded, setExpanded] = useState(defaultExpanded)
  const [draftVisuals, setDraftVisuals] = useState<WebsiteVisuals>({})
  const [hasLocalEdits, setHasLocalEdits] = useState(false)
  const [uploadingKey, setUploadingKey] = useState<VisualSlotKey | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setActiveFilter(scope)
  }, [scope])

  useEffect(() => {
    if (!settings || Object.keys(settings).length === 0) {
      void fetchSettings()
    }
  }, [settings, fetchSettings])

  useEffect(() => {
    if (!hasLocalEdits) {
      setDraftVisuals(settings?.visuals || {})
    }
  }, [settings, hasLocalEdits])

  const scopedSlots = useMemo(
    () =>
      scope === "all"
        ? WEBSITE_VISUAL_SLOTS
        : WEBSITE_VISUAL_SLOTS.filter((slot) => slot.scope === scope),
    [scope]
  )

  const visibleSlots = useMemo(
    () =>
      activeFilter === "all"
        ? scopedSlots
        : scopedSlots.filter((slot) => slot.scope === activeFilter),
    [scopedSlots, activeFilter]
  )

  const customCount = useMemo(
    () =>
      scopedSlots.filter((slot) => {
        const val = (draftVisuals[slot.key] ?? "").trim()
        return Boolean(val && val !== slot.defaultUrl)
      }).length,
    [scopedSlots, draftVisuals]
  )

  const setSlotValue = (key: VisualSlotKey, value: string) => {
    setDraftVisuals((prev) => ({ ...prev, [key]: value }))
    setHasLocalEdits(true)
  }

  const handleUploadFile = async (slot: VisualSlotConfig, file: File | undefined) => {
    if (!file) return
    setUploadingKey(slot.key)
    try {
      const token = useAuthStore.getState().session?.token
      const formData = new FormData()
      formData.append("image", file)
      const res = await fetch("/api/upload/image", {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        toast.error(err.error || "Tải ảnh lên thất bại")
        return
      }
      const data = await res.json()
      if (!data?.url) {
        toast.error("Máy chủ không trả về đường dẫn ảnh")
        return
      }
      addMedia({
        url: data.url,
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        type: "image",
      })
      setSlotValue(slot.key, data.url)
      toast.success(`Đã tải lên ảnh cho "${slot.label}". Bấm Lưu để áp dụng ra website!`)
    } catch {
      toast.error("Lỗi kết nối khi tải ảnh lên")
    } finally {
      setUploadingKey(null)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const latestSettings = useDataStore.getState().settings || {}
      const mergedVisuals: WebsiteVisuals = {
        ...(latestSettings.visuals || {}),
      }

      for (const slot of scopedSlots) {
        const val = (draftVisuals[slot.key] ?? "").trim()
        if (val && val !== slot.defaultUrl) {
          mergedVisuals[slot.key] = val
        } else {
          delete mergedVisuals[slot.key]
        }
      }

      const ok = await updateSettings({
        ...latestSettings,
        visuals: mergedVisuals,
      })

      if (ok) {
        setDraftVisuals(mergedVisuals)
        setHasLocalEdits(false)
      }
    } finally {
      setSaving(false)
    }
  }

  const meta = SCOPE_META[scope]

  return (
    <section
      className={`rounded-xl border border-neutral-200 bg-white p-4 md:p-6 shadow-sm ${className}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-neutral-200 pb-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-bold text-lg text-neutral-950">{meta.title}</h2>
            <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-700">
              {customCount}/{scopedSlots.length} ảnh tùy chỉnh
            </span>
          </div>
          <p className="mt-1 text-xs text-neutral-500">{meta.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {scope === "training" && (
            <Link
              href="/admin/faqs"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-neutral-200 bg-neutral-50 px-3 text-xs font-medium text-neutral-700 hover:bg-neutral-100 transition-colors"
            >
              <span>Quản lý FAQ Đào tạo</span>
              <ExternalLink className="size-3.5" />
            </Link>
          )}

          <Button
            type="button"
            size="sm"
            onClick={() => void handleSave()}
            disabled={saving || uploadingKey !== null || !hasLocalEdits}
            className="gap-1.5"
          >
            {saving ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <Save className="size-3.5" />
            )}
            <span>{saving ? "Đang lưu..." : "Lưu hình ảnh"}</span>
          </Button>

          {scope !== "all" && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setExpanded((prev) => !prev)}
              aria-label={expanded ? "Thu gọn" : "Mở rộng"}
              className="px-2.5"
            >
              {expanded ? (
                <ChevronUp className="size-4" />
              ) : (
                <ChevronDown className="size-4" />
              )}
            </Button>
          )}
        </div>
      </div>

      {expanded && (
        <div className="mt-4 space-y-4">
          {scope === "all" && (
            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => {
                const count =
                  tab.value === "all"
                    ? scopedSlots.length
                    : scopedSlots.filter((s) => s.scope === tab.value).length
                const active = activeFilter === tab.value
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActiveFilter(tab.value)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-neutral-900 text-white"
                        : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                    }`}
                  >
                    {tab.label} ({count})
                  </button>
                )
              })}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleSlots.map((slot) => {
              const rawValue = draftVisuals[slot.key] ?? ""
              const trimmed = rawValue.trim()
              const isCustom = Boolean(trimmed && trimmed !== slot.defaultUrl)
              const previewSrc = trimmed || slot.defaultUrl
              const isUploading = uploadingKey === slot.key

              return (
                <article
                  key={slot.key}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-neutral-200 bg-neutral-50/60 p-3.5"
                >
                  <div className="space-y-2.5">
                    <VisualPreview
                      src={previewSrc}
                      alt={slot.label}
                      isCustom={isCustom}
                      aspectHint={slot.aspectHint}
                    />
                    <div>
                      <h3 className="text-sm font-bold text-neutral-900">
                        {slot.label}
                      </h3>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-neutral-500">
                        {slot.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Input
                      value={rawValue}
                      onChange={(e) => setSlotValue(slot.key, e.target.value)}
                      placeholder={slot.defaultUrl}
                      className="h-8 bg-white text-xs font-mono"
                    />

                    <div className="flex flex-wrap items-center gap-1.5">
                      <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 transition-colors">
                        {isUploading ? (
                          <Loader2 className="size-3.5 animate-spin" />
                        ) : (
                          <UploadCloud className="size-3.5" />
                        )}
                        <span>{isUploading ? "Đang tải..." : "Tải lên"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={isUploading}
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0]
                            e.target.value = ""
                            void handleUploadFile(slot, file)
                          }}
                        />
                      </label>

                      {onPickFromMediaLibrary && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            onPickFromMediaLibrary((url) =>
                              setSlotValue(slot.key, url)
                            )
                          }
                          className="h-8 gap-1 px-2.5 text-xs bg-white"
                        >
                          <Images className="size-3.5" />
                          <span>Thư viện</span>
                        </Button>
                      )}

                      {trimmed && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setSlotValue(slot.key, "")}
                          className="h-8 gap-1 px-2 text-xs text-neutral-600 hover:text-neutral-900 ml-auto"
                          title="Khôi phục ảnh mặc định"
                        >
                          <RotateCcw className="size-3" />
                          <span>Mặc định</span>
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
