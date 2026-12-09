import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"

const ALLOWED_PATHS = new Set([
  "/",
  "/services",
  "/training",
  "/lookbook",
  "/about",
  "/contact",
  "/shop",
  "/merchandise",
])

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ") || authHeader.length <= 10) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json().catch(() => ({}))
    const requestedPaths: unknown[] = Array.isArray(body?.paths)
      ? body.paths
      : ["/", "/services", "/training"]

    const revalidated: string[] = []
    for (const path of requestedPaths) {
      if (typeof path === "string" && ALLOWED_PATHS.has(path)) {
        if (path === "/") {
          revalidatePath("/", "layout")
        } else {
          revalidatePath(path)
          if (path === "/merchandise") {
            revalidatePath("/merchandise/[slug]", "page")
          }
        }
        revalidated.push(path)
      }
    }

    return NextResponse.json({ revalidated }, { status: 200 })
  } catch {
    return NextResponse.json({ error: "Failed to revalidate" }, { status: 500 })
  }
}
