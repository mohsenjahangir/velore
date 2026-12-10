"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Bookmark, Search, ArrowUpRight, Clock3 } from "lucide-react";
import { journalCategories, journalStories } from "@/data/journal";
const STORAGE_KEY = "velore-journal-saved-v1";
export default function JournalExplorer() {
  const [category, setCategory] = useState<(typeof journalCategories)[number]>("All stories");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);
  useEffect(() => { try { setSaved(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")); } catch { setSaved([]); } }, []);
  const toggleSaved = (slug: string) => setSaved((current) => {
    const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
  });
  const filtered = useMemo(() => journalStories.filter((story) =>
    (category === "All stories" || story.category === category) &&
    (!savedOnly || saved.includes(story.slug)) &&
    `${story.title} ${story.dek} ${story.category}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [category, query, savedOnly, saved]);
  const featured = journalStories.find((story) => story.featured)!;
  const rest = filtered.filter((story) => story.slug !== featured.slug);
  const showFeatured = category === "All stories" && !query.trim() && !savedOnly;
  return <main className="journal-page">
    <section className="journal-masthead container">
      <div><span className="eyebrow">The VELORE journal · Issue 01</span><h1>Point of <em>view.</em></h1><p>Ideas, observations and useful notes on getting dressed, choosing well and living with the things you keep.</p></div>
      <div className="journal-masthead-note"><span>THE EDIT</span><strong>STYLE / CULTURE / MATERIALS</strong><span>EST. 2026</span></div>
    </section>
    {showFeatured && <section className="journal-feature container">
      <Link href={`/journal/${featured.slug}`} className="journal-feature-image"><Image src={featured.image} alt={featured.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 58vw"/><span className="journal-image-label">EDITOR'S NOTE · 01</span></Link>
      <div className="journal-feature-copy"><span className="eyebrow">{featured.category} · {featured.date}</span><h2><Link href={`/journal/${featured.slug}`}>{featured.title}</Link></h2><p>{featured.dek}</p><div className="journal-meta"><span>{featured.author}</span><span><Clock3 size={13}/> {featured.readTime} min read</span></div><Link className="journal-read-link" href={`/journal/${featured.slug}`}>Read the story <ArrowUpRight size={15}/></Link></div>
    </section>}
    <section className="container journal-discover">
      <div className="journal-toolbar"><div><span className="eyebrow">Explore the journal</span><h2>Latest stories</h2></div><label className="journal-search"><Search size={16}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search stories..." aria-label="Search journal stories"/></label></div>
      <div className="journal-filters" role="group" aria-label="Filter journal by category">{journalCategories.map((item)=><button type="button" key={item} className={category===item?"active":""} onClick={()=>setCategory(item)}>{item}</button>)}<button type="button" className={savedOnly?"active journal-saved-filter": "journal-saved-filter"} onClick={()=>setSavedOnly(!savedOnly)}><Bookmark size={13}/> Saved ({saved.length})</button></div>
      {filtered.length ? <div className="journal-grid">{(showFeatured ? rest : filtered).map((story,index)=><article className="journal-card" key={story.slug}>
        <div className="journal-card-image"><Link href={`/journal/${story.slug}`}><Image src={story.image} alt={story.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw" loading="lazy"/></Link><span className="journal-card-index">{String(index+1).padStart(2,"0")}</span><button className={saved.includes(story.slug)?"journal-bookmark is-saved":"journal-bookmark"} type="button" aria-label={saved.includes(story.slug)?"Remove saved story":"Save story"} aria-pressed={saved.includes(story.slug)} onClick={()=>toggleSaved(story.slug)}><Bookmark size={16} fill={saved.includes(story.slug)?"currentColor":"none"}/></button></div>
        <div className="journal-card-copy"><div className="journal-card-kicker"><span>{story.category}</span><span>{story.date}</span></div><h3><Link href={`/journal/${story.slug}`}>{story.title}</Link></h3><p>{story.dek}</p><div className="journal-card-bottom"><span><Clock3 size={12}/> {story.readTime} min read</span><Link href={`/journal/${story.slug}`} aria-label={`Read ${story.title}`}>Read story <ArrowUpRight size={14}/></Link></div></div>
      </article>)}</div> : <div className="journal-empty"><span className="eyebrow">Nothing here just yet</span><h3>No stories match that view.</h3><p>Try another category or clear your search.</p><button type="button" onClick={()=>{setCategory("All stories");setQuery("");setSavedOnly(false)}}>Reset journal filters</button></div>}
    </section>
    <section className="journal-signoff"><span className="eyebrow">A slower scroll. A better read.</span><p>New perspectives, never noise.</p><Link href="/shop">Back to the collection <ArrowUpRight size={14}/></Link></section>
  </main>;
}
