export async function generateStaticParams() {
  return [
    { slug: 'vikash-kumar' },
    { slug: 'demo-user' },
    { slug: 'sample-resume' },
  ];
}

import { notFound } from "next/navigation"
import { PortfolioView } from "@/components/portfolio/portfolio-view"

// This would normally fetch from database based on slug
// For now, we'll use client-side rendering with localStorage data
export default async function PortfolioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  if (!slug) {
    notFound()
  }

  return <PortfolioView slug={slug} />
}
