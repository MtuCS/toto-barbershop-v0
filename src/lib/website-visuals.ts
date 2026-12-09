import type { SettingsData, WebsiteVisuals } from "@/types"

export type VisualScope = "all" | "home" | "services" | "training" | "merchandise"

export type VisualSlotKey = keyof WebsiteVisuals

export interface VisualSlotConfig {
  key: VisualSlotKey
  scope: Exclude<VisualScope, "all">
  label: string
  description: string
  defaultUrl: string
  aspectHint: string
}

export const DEFAULT_WEBSITE_VISUALS: Required<WebsiteVisuals> = {
  homeHeroImage: "/images/Visual.jpg",
  servicesHeroImage: "/images/service-banner.jpg",
  serviceGroup1Image: "/images/service-cut.jpg",
  serviceGroup2Image: "/images/service-shave.jpg",
  serviceGroup3Image: "/images/combo.jpg",
  serviceGroup4Image: "/images/ourshop-2.jpg",
  trainingHeroImage: "/images/service-banner.jpg",
  trainingCareerImage: "/images/ourshop-5.jpg",
  trainingInstructorImage: "/images/instructor.png",
  merchandiseHeroImage: "/images/merch-lifestyle.png",
}

export const WEBSITE_VISUAL_SLOTS: VisualSlotConfig[] = [
  {
    key: "homeHeroImage",
    scope: "home",
    label: "Ảnh Hero Trang Chủ (/)",
    description: "Khung ảnh chính nằm bên phải phần mở đầu trang chủ.",
    defaultUrl: DEFAULT_WEBSITE_VISUALS.homeHeroImage,
    aspectHint: "Tỷ lệ ngang 16:9 / 16:8",
  },
  {
    key: "servicesHeroImage",
    scope: "services",
    label: "Ảnh Nền / Showcase Đầu Trang Dịch Vụ (/services)",
    description: "Ảnh lớn ở khung đầu trang Dịch Vụ & Bảng Giá.",
    defaultUrl: DEFAULT_WEBSITE_VISUALS.servicesHeroImage,
    aspectHint: "Tỷ lệ ngang 16:10",
  },
  {
    key: "serviceGroup1Image",
    scope: "services",
    label: "Ảnh Thẻ 01 — Tóc & Tạo Kiểu",
    description: "Ảnh minh họa cho nhóm dịch vụ Tóc & Tạo Kiểu trên /services.",
    defaultUrl: DEFAULT_WEBSITE_VISUALS.serviceGroup1Image,
    aspectHint: "Tỷ lệ ngang 4:3 hoặc 16:10",
  },
  {
    key: "serviceGroup2Image",
    scope: "services",
    label: "Ảnh Thẻ 02 — Gội & Cạo",
    description: "Ảnh minh họa cho nhóm dịch vụ Gội & Cạo trên /services.",
    defaultUrl: DEFAULT_WEBSITE_VISUALS.serviceGroup2Image,
    aspectHint: "Tỷ lệ ngang 4:3 hoặc 16:10",
  },
  {
    key: "serviceGroup3Image",
    scope: "services",
    label: "Ảnh Thẻ 03 — Chăm Sóc Da Mặt",
    description: "Ảnh minh họa cho nhóm Chăm Sóc Da Mặt trên /services.",
    defaultUrl: DEFAULT_WEBSITE_VISUALS.serviceGroup3Image,
    aspectHint: "Tỷ lệ ngang 4:3 hoặc 16:10",
  },
  {
    key: "serviceGroup4Image",
    scope: "services",
    label: "Ảnh Thẻ 04 — Mấy Gói Combo",
    description: "Ảnh minh họa cho thẻ Combo nổi bật trên /services.",
    defaultUrl: DEFAULT_WEBSITE_VISUALS.serviceGroup4Image,
    aspectHint: "Tỷ lệ ngang 4:3 hoặc 16:10",
  },
  {
    key: "trainingHeroImage",
    scope: "training",
    label: "Ảnh Showcase Đầu Trang Đào Tạo (/training)",
    description: "Ảnh lớn trong khung đầu trang Đào Tạo Nghề Barber.",
    defaultUrl: DEFAULT_WEBSITE_VISUALS.trainingHeroImage,
    aspectHint: "Tỷ lệ ngang 16:10",
  },
  {
    key: "trainingCareerImage",
    scope: "training",
    label: "Ảnh Triển Vọng Nghề Nghiệp (/training)",
    description: "Ảnh bên phải khối Đầu Ra Sau Khóa Học / Triển Vọng Nghề Nghiệp.",
    defaultUrl: DEFAULT_WEBSITE_VISUALS.trainingCareerImage,
    aspectHint: "Tỷ lệ ngang 4:3",
  },
  {
    key: "trainingInstructorImage",
    scope: "training",
    label: "Ảnh Khối Đăng Ký Tư Vấn (/training)",
    description: "Ảnh vuông cạnh form Đăng Ký Tư Vấn học nghề.",
    defaultUrl: DEFAULT_WEBSITE_VISUALS.trainingInstructorImage,
    aspectHint: "Tỷ lệ vuông 1:1",
  },
  {
    key: "merchandiseHeroImage",
    scope: "merchandise",
    label: "Ảnh Showcase Đầu Trang TOTO Merch & Co. (/merchandise)",
    description: "Ảnh lớn trong khung đầu trang TOTO Beyond The Barber & Merchandise.",
    defaultUrl: DEFAULT_WEBSITE_VISUALS.merchandiseHeroImage,
    aspectHint: "Tỷ lệ ngang 16:10",
  },
]

export function resolveWebsiteVisual(
  settings: Partial<SettingsData> | Record<string, any> | null | undefined,
  key: VisualSlotKey
): string {
  const configured = settings?.visuals?.[key]
  if (typeof configured === "string" && configured.trim().length > 0) {
    return configured.trim()
  }
  return DEFAULT_WEBSITE_VISUALS[key]
}
