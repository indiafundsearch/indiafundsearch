import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AnswerPage } from '@/components/learn/AnswerPage'
import { TAX_TREATY_SLUGS, taxTreatyBySlug } from '@/lib/content/taxTreaty'
import { pageMeta } from '@/lib/seo'

const MARKET: Record<string, string> = {
  'india-us': 'If you are a US taxpayer with Indian investments',
  'india-singapore': 'If you are tax-resident in Singapore',
  'india-uk': 'If you are UK-resident with Indian investments',
  'india-uae': 'If you are tax-resident in the UAE',
  'india-canada': 'If you are tax-resident in Canada',
  'india-hong-kong': 'If you are resident in Hong Kong',
}

export function generateStaticParams() {
  return TAX_TREATY_SLUGS.map((slug) => ({ slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const answer = taxTreatyBySlug(slug)
  if (!answer) return {}
  return pageMeta({
    title: answer.metaTitle,
    description: answer.metaDescription,
    path: `/tax-treaty/${slug}`,
    ogTitle: answer.question,
    dynamicOg: true,
  })
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const answer = taxTreatyBySlug(slug)
  if (!answer) notFound()
  return (
    <AnswerPage
      answer={answer}
      basePath="/tax-treaty"
      hubLabel="NRI guides by country"
      hubHref="/nri"
      marketNote={MARKET[slug]}
    />
  )
}
