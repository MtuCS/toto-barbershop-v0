"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Dices, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { MAIN_NAV, SITE_NAME } from "@/lib/constants"
import { GooeyNav } from "@/components/website/gooey-nav"
import { useDataStore } from "@/store/data-store"
import { Button, buttonVariants } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

function Logo() {
  const pathname = usePathname()

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <Link
      href="/"
      onClick={handleLogoClick}
      className="group inline-flex shrink-0 items-baseline py-2 text-foreground cursor-pointer"
      aria-label={`${SITE_NAME}, trang chủ`}
    >
      <span className="font-akira text-[1.4rem] font-bold leading-none tracking-normal transition-transform duration-300 group-hover:-translate-y-px max-[374px]:text-[1.2rem]">
        ToTo
      </span>
      <span className="font-akira relative ml-3 pb-0.5 text-[0.98rem] font-black leading-none tracking-[0.2em] text-primary max-[374px]:ml-2 max-[374px]:text-[0.78rem]">
        BARBERSHOP
        <span
          className="absolute -bottom-1 left-0 h-0.5 w-full origin-left bg-primary transition-transform duration-300 group-hover:scale-x-50"
          aria-hidden="true"
        />
      </span>
    </Link>
  )
}

const HEADER_NAV = MAIN_NAV.filter((link) => link.showInHeader !== false)

const MOBILE_NAV_LIST = [
  { label: "Trang chủ", href: "/" },
  { label: "Dịch vụ", href: "/services" },
  { label: "Đào tạo", href: "/training" },
  { label: "TOTO Merch & Co.", href: "/merchandise" },
]

export function SiteHeader({
  initialShowLuckyWheel = false,
}: {
  initialShowLuckyWheel?: boolean
} = {}) {
  const pathname = usePathname()
  const [sheetOpen, setSheetOpen] = useState(false)

  // Trạng thái bật/tắt Vòng quay may mắn được đồng bộ từ /admin (settings.features.showLuckyWheel)
  const storeShowLuckyWheel = useDataStore(
    (state) => state.settings?.features?.showLuckyWheel
  )
  const showLuckyWheel =
    typeof storeShowLuckyWheel === "boolean"
      ? storeShowLuckyWheel
      : initialShowLuckyWheel

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <header className="site-glass-header fixed inset-x-0 top-0 z-50 border-b border-white/60 text-foreground backdrop-blur-xl backdrop-saturate-150 shadow-[0_10px_40px_rgba(7,17,15,0.14),inset_0_1px_0_rgba(255,255,255,0.82)]">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-5 md:gap-3 md:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] xl:gap-4">
        <div className="flex shrink-0 items-center lg:justify-self-start">
          <Logo />
        </div>

        {HEADER_NAV.length > 0 && (
          <div className="hidden min-w-0 md:flex md:flex-1 md:justify-center lg:flex-none lg:justify-self-center">
            <GooeyNav items={HEADER_NAV} />
          </div>
        )}

        {/* Right Section: Lucky Wheel (chỉ hiện khi bật trong /admin) + Mobile Menu */}
        <div
          className={cn(
            "flex shrink-0 items-center justify-end gap-2 sm:gap-3 lg:justify-self-end",
            !showLuckyWheel && "md:hidden lg:flex"
          )}
        >
          {showLuckyWheel && (
            <Link href="/lucky-wheel" className="hidden md:inline-flex">
              <Button
                variant="ghost"
                size="icon"
                className="relative cursor-pointer rounded-full transition-all duration-200 hover:bg-neutral-100 hover:text-primary hover:scale-110 active:scale-95"
                aria-label="Vòng quay may mắn"
                title="Vòng quay may mắn"
              >
                <Dices className="size-5" />
              </Button>
            </Link>
          )}

          {/* Mobile Menu Trigger (Dấu 3 gạch - Mobile Only) */}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "relative flex md:hidden items-center justify-center p-2 hover:text-primary active:scale-95"
              )}
              aria-label="Mở menu"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col overflow-y-auto max-h-[100dvh] w-full max-w-sm p-6">
              <SheetHeader className="text-left pb-3 border-b border-border/60">
                <SheetTitle className="font-display text-2xl font-bold uppercase tracking-wide">
                  ToTo <span className="text-primary text-base">Barbershop</span>
                </SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col space-y-1.5 pt-5 pb-2" aria-label="Điều hướng di động">
                {MOBILE_NAV_LIST.map((link) => {
                  const active = isActive(link.href)
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setSheetOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3 py-3 font-display text-base uppercase tracking-wide transition-colors",
                        active
                          ? "bg-primary/10 text-primary font-bold"
                          : "text-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800/60 hover:text-primary"
                      )}
                    >
                      <span>{link.label}</span>
                      <ChevronRight className={cn("size-4 text-muted-foreground", active && "text-primary")} />
                    </Link>
                  )
                })}
              </nav>

              {showLuckyWheel && (
                <div className="mt-6 pt-5 border-t border-border/60">
                  <Link
                    href="/lucky-wheel"
                    onClick={() => setSheetOpen(false)}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-border/80 bg-transparent px-3 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800/60 active:scale-95"
                  >
                    <Dices className="size-4 text-primary" />
                    <span>Vòng quay may mắn</span>
                  </Link>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
