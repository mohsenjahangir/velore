import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock3 } from "lucide-react";
import { getJournalStory, journalStories } from "@/data/journal";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return journalStories.map((story) => ({ slug: story.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const story = getJournalStory(slug);
  return story ? { title: `${story.title} — VELORE Journal`, description: story.dek, openGraph: { title: story.title, description: story.dek, images: [story.image] } } : { title: "Story not found — VELORE" };
}
export default async function JournalStoryPage({ params }: Props) {
  const { slug } = await params; const story = getJournalStory(slug); if (!story) notFound();
  const related = journalStories.filter((item) => item.slug !== story.slug && item.category === story.category).slice(0, 2);
  return <main className="journal-article container">
    <div className="journal-breadcrumb"><Link href="/journal"><ArrowLeft size={14}/> Back to the journal</Link><span>{story.category}</span></div>
    <header className="journal-article-head"><span className="eyebrow">{story.category} · {story.date}</span><h1>{story.title}</h1><p>{story.dek}</p><div className="journal-meta"><span>Words by {story.author}</span><span><Clock3 size={13}/> {story.readTime} min read</span></div></header>
    <figure className="journal-article-hero"><Image src={story.image} alt={story.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 1100px"/><figcaption>{story.imageAlt}</figcaption></figure>
    <div className="journal-article-layout"><aside><span className="eyebrow">IN THIS STORY</span><strong>{story.category}</strong><span>{story.readTime} MIN READ</span><Link href="/journal">More from the journal <ArrowUpRight size={13}/></Link></aside><article className="journal-prose">{story.body.map((paragraph,index)=><p key={index}>{paragraph}</p>)}<div className="journal-article-end"><span>—</span><strong>VELORE, fewer better things.</strong></div></article></div>
    {related.length>0&&<section className="journal-related"><div className="section-head"><div><span className="eyebrow">Keep reading</span><h2>More in {story.category.toLowerCase()}.</h2></div><Link href="/journal" className="text-link">All stories ↗</Link></div><div className="journal-related-grid">{related.map((item)=><Link href={`/journal/${item.slug}`} key={item.slug}><span>{item.date} · {item.readTime} MIN</span><strong>{item.title}</strong><i>Read story ↗</i></Link>)}</div></section>}
  </main>;
}
