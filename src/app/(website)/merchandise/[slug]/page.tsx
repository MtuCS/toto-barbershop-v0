import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { MerchandiseStoryPage } from "@/components/website/merchandise-story-page"
import { getStories } from "@/lib/api"
import { resolveBeyondProjectBySlug } from "@/lib/beyond-the-barber"

type StoryPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const stories = await getStories()
  const { project } = resolveBeyondProjectBySlug(stories, slug)

  if (!project) return {}

  return {
    title: `${project.title} — TOTO Beyond The Barber | ToTo Barbershop`,
    description: project.manifesto || project.subtitle,
    openGraph: {
      title: `${project.title} — TOTO Beyond The Barber`,
      description: project.manifesto || project.subtitle,
      images: project.heroImage ? [{ url: project.heroImage }] : [],
    },
  }
}

export default async function Page({ params }: StoryPageProps) {
  const { slug } = await params
  const stories = await getStories()
  const { project, nextProject } = resolveBeyondProjectBySlug(stories, slug)

  if (!project) notFound()

  return <MerchandiseStoryPage story={project} nextStory={nextProject} />
}
