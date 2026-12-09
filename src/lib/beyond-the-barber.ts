import type { MerchandiseStory, StoryBlock, StoryBlockType } from "@/types"

export const TOTO_MESSENGER_URL = "https://m.me/totobarbershopHCM"
export const TOTO_ZALO_URL = "https://zalo.me/0981378179"

const VALID_BLOCK_TYPES = new Set<StoryBlockType>([
  "text",
  "image",
  "quote",
  "gallery",
])

/**
 * Legacy seed/test slugs currently present in DB before real Beyond The Barber
 * projects are published in /admin/merchandise-stories.
 */
export const LEGACY_SAMPLE_STORY_SLUGS = new Set([
  "test-workwear-chapter",
  "workwear-chapter",
  "the-origin",
])

export function buildProjectInquiryMessage(projectTitle: string): string {
  return `Tôi đang quan tâm đến dự án "${projectTitle}" của ToTo Barbershop. Tôi muốn tìm hiểu thêm về dự án này.`
}

export function buildProjectMessengerUrl(projectTitle: string): string {
  const text = buildProjectInquiryMessage(projectTitle)
  return `${TOTO_MESSENGER_URL}?text=${encodeURIComponent(text)}`
}

export function buildGeneralBeyondMessengerUrl(): string {
  const text =
    "Chào ToTo Barbershop, tôi muốn tìm hiểu thêm hoặc trao đổi hợp tác về các dự án & hoạt động của TOTO."
  return `${TOTO_MESSENGER_URL}?text=${encodeURIComponent(text)}`
}

export function sanitizeStoryImageUrl(url: string): string {
  const trimmed = url.trim()
  if (!trimmed) return ""
  if (trimmed.includes("merch-jacket-detail.png")) {
    return trimmed.replace("merch-jacket-detail.png", "merch-jacket1.png")
  }
  return trimmed
}

export function normalizeStoryBlocks(value: unknown): StoryBlock[] {
  let raw = value
  if (typeof value === "string") {
    try {
      raw = JSON.parse(value)
    } catch {
      raw = value.trim() ? [value] : []
    }
  }
  if (!Array.isArray(raw)) return []

  return raw
    .map((block, index): StoryBlock | null => {
      if (typeof block === "string") {
        const cleaned = block.trim()
        if (!cleaned) return null
        return {
          id: `block-${index + 1}`,
          type: "text",
          body: cleaned,
        }
      }
      if (!block || typeof block !== "object") return null
      const candidate = block as Partial<StoryBlock>
      const type: StoryBlockType =
        candidate.type && VALID_BLOCK_TYPES.has(candidate.type)
          ? candidate.type
          : "text"
      const images = Array.isArray(candidate.images)
        ? candidate.images
            .filter((img): img is string => typeof img === "string")
            .map(sanitizeStoryImageUrl)
            .filter(Boolean)
        : []
      const image =
        typeof candidate.image === "string"
          ? sanitizeStoryImageUrl(candidate.image)
          : ""
      const heading =
        typeof candidate.heading === "string" ? candidate.heading.trim() : ""
      const body =
        typeof candidate.body === "string" ? candidate.body.trim() : ""

      if (type === "text" && !heading && !body) return null
      if (type === "quote" && !body) return null
      if (type === "image" && !image) return null
      if (type === "gallery" && images.length === 0) return null

      return {
        id: candidate.id ?? `block-${index + 1}`,
        type,
        heading,
        body,
        image,
        images,
      }
    })
    .filter((item): item is StoryBlock => item !== null)
}

export function normalizeStoryGallery(value: unknown): string[] {
  let raw = value
  if (typeof raw === "string") {
    try {
      raw = JSON.parse(raw)
    } catch {
      raw = []
    }
  }
  if (!Array.isArray(raw)) return []

  const seen = new Set<string>()
  const result: string[] = []
  for (const item of raw) {
    if (typeof item !== "string") continue
    const url = sanitizeStoryImageUrl(item)
    if (url && !seen.has(url)) {
      seen.add(url)
      result.push(url)
    }
  }
  return result
}

export function extractStoryAllImages(story: MerchandiseStory): string[] {
  const seen = new Set<string>()
  const images: string[] = []

  const push = (url?: string) => {
    if (!url) return
    const cleaned = sanitizeStoryImageUrl(url)
    if (cleaned && !seen.has(cleaned)) {
      seen.add(cleaned)
      images.push(cleaned)
    }
  }

  for (const img of normalizeStoryGallery(story.gallery)) {
    push(img)
  }

  for (const block of normalizeStoryBlocks(story.blocks)) {
    if (block.type === "image" && block.image) push(block.image)
    if (block.type === "gallery" && block.images) {
      for (const img of block.images) push(img)
    }
  }

  if (images.length === 0 && story.heroImage) {
    push(story.heroImage)
  }

  return images
}

/**
 * 5 curated sample projects matching the client's brief for UI preview & fallback
 * whenever real Beyond The Barber stories have not yet been published in Admin.
 */
export const FALLBACK_BEYOND_PROJECTS: MerchandiseStory[] = [
  {
    id: "beyond-charity-tee",
    slug: "ao-thien-nguyen-toto",
    title: "Áo Thiện Nguyện ToTo",
    subtitle: "Thiện nguyện",
    heroImage: "/images/merch-tee.png",
    manifesto:
      "Dự án áo thun phiên bản đặc biệt do anh em ToTo tự tay lên ý tưởng và thực hiện — 100% lợi nhuận được đóng góp vào quỹ thiện nguyện, cắt tóc miễn phí và sẻ chia cùng những hoàn cảnh khó khăn tại Sài Gòn.",
    blocks: [
      {
        id: "charity-1",
        type: "text",
        heading: "Khởi nguồn từ chiếc ghế cắt tóc",
        body: "Tại ToTo, mỗi chiếc áo không chỉ là đồ mặc hằng ngày mà còn là nhịp cầu kết nối tấm lòng của anh em thợ và khách hàng quen.\n\nToàn bộ lợi nhuận từ đợt phát hành Áo Thiện Nguyện được dùng để chuẩn bị những phần quà thiết thực và tổ chức các buổi cắt tóc miễn phí cuối tuần cho các cô chú lao động, các em nhỏ ở mái ấm.",
      },
      {
        id: "charity-2",
        type: "quote",
        body: "Một mái tóc gọn gàng mang lại nụ cười — một chiếc áo sẻ chia mang lại hơi ấm đi xa hơn cánh cửa tiệm.",
      },
      {
        id: "charity-3",
        type: "gallery",
        heading: "Thiết kế tối giản & dấu ấn đồng hành",
        images: [
          "/images/merch-tee.png",
          "/images/merch-lifestyle.png",
          "/images/behind-scenes.png",
        ],
      },
    ],
    gallery: [
      "/images/merch-tee.png",
      "/images/merch-lifestyle.png",
      "/images/behind-scenes.png",
      "/images/ourshop-1.jpg",
      "/images/ourshop-2.jpg",
      "/images/about.png",
    ],
    relatedProductIds: [],
    status: "published",
    order: 1,
  },
  {
    id: "beyond-run-club",
    slug: "toto-run-club",
    title: "ToTo Run Club",
    subtitle: "Chạy bộ",
    heroImage: "/images/ourshop-3.jpg",
    manifesto:
      "Cộng đồng chạy bộ sáng cuối tuần quy tụ anh em thợ cắt tóc và khách hàng của ToTo — cùng nhau giữ kỷ luật thể lực, nạp năng lượng tích cực trước khi mở cửa tiệm đón ngày mới.",
    blocks: [
      {
        id: "run-1",
        type: "text",
        heading: "Bước chạy sáng từ 85 Đồng Đen",
        body: "Không cần thành tích chuyên nghiệp, ToTo Run Club mở cửa cho mọi anh em muốn bắt đầu ngày mới thật tỉnh táo. Mỗi cung đường 5km – 10km là dịp anh em trò chuyện, chia sẻ năng lượng và gắn kết ngoài giờ làm việc.\n\nSau mỗi buổi chạy, cả nhóm lại tụ tập ly cà phê sáng và mang trọn tinh thần khoẻ khoắn đó trở lại với nghề.",
      },
      {
        id: "run-2",
        type: "quote",
        body: "Muốn cầm kéo bền bỉ suốt nhiều năm, trước hết phải rèn cho mình một nhịp sống thật khỏe và kỷ luật.",
      },
      {
        id: "run-3",
        type: "image",
        heading: "Khoảnh khắc anh em trước giờ xuất phát",
        image: "/images/ourshop-6.jpg",
      },
    ],
    gallery: [
      "/images/ourshop-3.jpg",
      "/images/ourshop-6.jpg",
      "/images/merch-cap.png",
      "/images/ourshop-4.jpg",
      "/images/ourshop-2.jpg",
    ],
    relatedProductIds: [],
    status: "published",
    order: 2,
  },
  {
    id: "beyond-football",
    slug: "toto-fc-bong-da",
    title: "ToTo FC · Bóng Đá Cộng Đồng",
    subtitle: "Bóng đá",
    heroImage: "/images/ourshop-5.jpg",
    manifesto:
      "Đội bóng phong trào ToTo FC — nơi anh em thợ cạo, học viên và những vị khách thân quen cùng ra sân giao lưu mỗi tuần, lan tỏa tinh thần đồng đội, fair-play và sức trẻ của văn hóa barber.",
    blocks: [
      {
        id: "fc-1",
        type: "text",
        heading: "Hết mình trên ghế cắt, cháy hết mình trên sân cỏ",
        body: "ToTo FC ra đời từ những buổi kèo bóng sau giờ đóng tiệm và nhanh chóng trở thành sân chơi thường niên với các trận giao hữu cùng nhiều barbershop bạn và các anh em local brand tại TP.HCM.\n\nBộ áo đấu mang tông xanh rêu đặc trưng của ToTo được thiết kế riêng cho đội bóng, thể hiện rõ tinh thần đoàn kết của tập thể.",
      },
      {
        id: "fc-2",
        type: "quote",
        body: "Trên sân không có khoảng cách giữa thợ và khách — chỉ có những người anh em cùng chung đam mê trái bóng tròn.",
      },
      {
        id: "fc-3",
        type: "gallery",
        heading: "Không khí sân cỏ & đồng đội ToTo FC",
        images: [
          "/images/ourshop-5.jpg",
          "/images/ourshop-7.jpg",
          "/images/ourshop-8.jpg",
        ],
      },
    ],
    gallery: [
      "/images/ourshop-5.jpg",
      "/images/ourshop-7.jpg",
      "/images/ourshop-8.jpg",
      "/images/merch-socks.png",
      "/images/training.png",
    ],
    relatedProductIds: [],
    status: "published",
    order: 3,
  },
  {
    id: "beyond-seasonal-collection",
    slug: "bst-mua-le-hoi-toto",
    title: "Bộ Sưu Tập Mùa Lễ Hội",
    subtitle: "BST Lễ hội",
    heroImage: "/images/merch-hoodie.png",
    manifesto:
      "Những bộ sưu tập merchandise phát hành giới hạn theo từng dịp đặc biệt trong năm (Tết, Giáng Sinh, Kỷ niệm tiệm) — giữ trọn form dáng bền bỉ, chất vải dày dặn và dấu ấn thủ công đặc trưng của ToTo.",
    blocks: [
      {
        id: "season-1",
        type: "text",
        heading: "Thiết kế để mặc lâu, không chạy theo số lượng",
        body: "Mỗi mùa lễ hội, ToTo đều ấp ủ một đợt phát hành số lượng giới hạn từ Hoodie, Chore Jacket, Nón nhung tăm đến Túi Tote canvas — dành tặng và chia sẻ cùng cộng đồng những người yêu mến phong cách của tiệm.\n\nTừng đường may, bảng màu xanh rêu – đen sâu và họa tiết in đều được kiểm duyệt kỹ như cách tụi mình chăm chút cho từng đường kéo.",
      },
      {
        id: "season-2",
        type: "quote",
        body: "Born in the shop, made for the street — tinh thần chỉn chu của tiệm đi cùng bạn trong mọi khoảnh khắc mùa lễ hội.",
      },
      {
        id: "season-3",
        type: "gallery",
        heading: "Cận cảnh các thiết kế giới hạn",
        images: [
          "/images/merch-hoodie.png",
          "/images/merch-jacket.png",
          "/images/merch-cap.png",
        ],
      },
    ],
    gallery: [
      "/images/merch-hoodie.png",
      "/images/merch-jacket.png",
      "/images/merch-jacket1.png",
      "/images/merch-cap.png",
      "/images/merch-tote.png",
    ],
    relatedProductIds: [],
    status: "published",
    order: 4,
  },
  {
    id: "beyond-brand-collab",
    slug: "du-an-hop-tac-thuong-hieu",
    title: "Dự Án Hợp Tác Thương Hiệu",
    subtitle: "Hợp tác thương hiệu",
    heroImage: "/images/merch-lifestyle.png",
    manifesto:
      "Chuỗi dự án kết hợp giữa ToTo Barbershop cùng các thương hiệu địa phương, quán cà phê, nghệ sĩ sáng tạo và đơn vị tổ chức sự kiện nhằm tạo nên những không gian trải nghiệm giao thoa văn hóa độc bản.",
    blocks: [
      {
        id: "collab-1",
        type: "text",
        heading: "Khi văn hóa Barber giao thoa cùng sáng tạo bản địa",
        body: "ToTo luôn rộng mở với những cái bắt tay cùng chung giá trị thẩm mỹ và sự chỉn chu: từ các buổi Pop-up Barbershop tại sự kiện âm nhạc – thời trang, phiên bản merchandise đồng thương hiệu cho đến các workshop cộng đồng.\n\nMỗi màn hợp tác là một câu chuyện mới giúp cộng đồng nhìn thấy barber không chỉ là dịch vụ cắt tóc, mà là một phong cách sống đầy cảm hứng.",
      },
      {
        id: "collab-2",
        type: "quote",
        body: "Những sự kết hợp thú vị nhất luôn bắt đầu từ những người làm nghề nghiêm túc và chung một nguồn năng lượng.",
      },
      {
        id: "collab-3",
        type: "image",
        heading: "Không gian trưng bày & giao lưu đối tác tại 85 Đồng Đen",
        image: "/images/interior.png",
      },
    ],
    gallery: [
      "/images/merch-lifestyle.png",
      "/images/interior.png",
      "/images/interior1.png",
      "/images/ourshop-4.jpg",
      "/images/hero-portrait.png",
    ],
    relatedProductIds: [],
    status: "published",
    order: 5,
  },
]

export function resolveBeyondProjects(
  stories: MerchandiseStory[] | null | undefined
): { projects: MerchandiseStory[]; isFallback: boolean } {
  const realPublished = (Array.isArray(stories) ? stories : [])
    .filter(
      (story) =>
        story &&
        story.status !== "draft" &&
        typeof story.slug === "string" &&
        story.slug.trim().length > 0 &&
        !LEGACY_SAMPLE_STORY_SLUGS.has(story.slug.trim())
    )
    .sort((a, b) => Number(a.order ?? 0) - Number(b.order ?? 0))

  if (realPublished.length > 0) {
    return { projects: realPublished, isFallback: false }
  }

  return { projects: FALLBACK_BEYOND_PROJECTS, isFallback: true }
}

export function resolveBeyondProjectBySlug(
  stories: MerchandiseStory[] | null | undefined,
  slug: string
): { project: MerchandiseStory | null; nextProject: MerchandiseStory | null } {
  const { projects } = resolveBeyondProjects(stories)

  const matchIndex = projects.findIndex((item) => item.slug === slug)
  if (matchIndex !== -1) {
    const project = projects[matchIndex]
    const nextProject =
      projects.length > 1
        ? projects[(matchIndex + 1) % projects.length]
        : null
    return { project, nextProject }
  }

  // Fallback direct lookup in raw published stories (for legacy links) or fallback list
  const rawMatch = (Array.isArray(stories) ? stories : []).find(
    (item) => item.slug === slug
  )
  if (rawMatch) {
    return {
      project: rawMatch,
      nextProject: projects[0] ?? null,
    }
  }

  const fallbackMatchIndex = FALLBACK_BEYOND_PROJECTS.findIndex(
    (item) => item.slug === slug
  )
  if (fallbackMatchIndex !== -1) {
    return {
      project: FALLBACK_BEYOND_PROJECTS[fallbackMatchIndex],
      nextProject:
        FALLBACK_BEYOND_PROJECTS[
          (fallbackMatchIndex + 1) % FALLBACK_BEYOND_PROJECTS.length
        ],
    }
  }

  return { project: null, nextProject: null }
}
