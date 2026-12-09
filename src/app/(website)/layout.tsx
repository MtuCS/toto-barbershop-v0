import type { ReactNode } from "react"
import { SiteHeader } from "@/components/website/site-header"
import { SiteFooter } from "@/components/website/site-footer"
import { FloatingContactButtons } from "@/components/website/floating-contact-buttons"
import { DataFetcher } from "@/components/website/data-fetcher"
import { SiteAtmosphere } from "@/components/website/site-atmosphere"
import { LocalBusinessSchema } from "@/components/website/local-business-schema"
import { getSettings } from "@/lib/api"

export default async function WebsiteLayout({ children }: { children: ReactNode }) {
  const settings = await getSettings()
  const initialShowLuckyWheel = Boolean(settings?.features?.showLuckyWheel)

  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-x-clip bg-[#07110f]">
      <LocalBusinessSchema />
      <SiteAtmosphere />
      <SiteHeader initialShowLuckyWheel={initialShowLuckyWheel} />
      <main className="relative z-10 flex-1 bg-[#07110f] pt-16">{children}</main>
      <div
        data-home-scene="contact"
        className="relative z-10 bg-[#050c0a]"
      >
        <SiteFooter />
      </div>
      <FloatingContactButtons />
      <DataFetcher />
    </div>
  )
}

