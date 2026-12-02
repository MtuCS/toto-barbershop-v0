import { Hero } from "@/components/website/home/hero"
import { Marquee } from "@/components/website/marquee"
import { VisualVideo } from "@/components/website/home/visual-video"
import { ServicesBento } from "@/components/website/home/services-bento"
import { HomeTestimonials } from "@/components/website/home/home-testimonials"
import { HomeLookbook } from "@/components/website/home/home-lookbook"
import { HomeValues } from "@/components/website/home/home-values"
import { FaqAccordion } from "@/components/website/faq-accordion"
import { getSettings } from "@/lib/api"
import { resolveWebsiteVisual } from "@/lib/website-visuals"

export default async function HomePage() {
  const settings = await getSettings()
  const heroImage = resolveWebsiteVisual(settings, "homeHeroImage")

  return (
    <>

      <div data-home-scene="campaign">
        <Marquee />
        <VisualVideo />
      </div>
      <Hero heroImage={heroImage} />
      {/* <QuickInfo /> */}
      <ServicesBento />
      <HomeValues />
      {/* Đã bỏ phần review Google theo yêu cầu */}
      {/* <HomeTestimonials /> */}
      <HomeLookbook />
      {/* <FaqAccordion /> */}

      {/* Tạm thời ẩn các scene theo yêu cầu */}
      {/* <MerchTeaser /> */}
      {/* <AboutIntro /> */}
      {/* <LookbookPreview /> */}
      {/* <GroomingFeatured /> */}
      {/* <TrainingTeaser /> */}
      {/* <SocialSection /> */}
    </>
  )
}

