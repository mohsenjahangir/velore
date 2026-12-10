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
  const [storageReady, setStorageReady] = useState(false);

  // Hydrate saved stories after mount to avoid server/client markup mismatches.
  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
      const validSlugs = new Set(journalStories.map((story) => story.slug));
      setSaved(Array.isArray(stored) ? stored.filter((slug): slug is string => typeof slug === "string" && validSlugs.has(slug)) : []);
    } catch {
      setSaved([]);
    } finally {
      setStorageReady(true);
    }
  }, []);

  // Persist outside the state updater: React state transitions stay pure and repeatable.
  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Browsers can block storage; bookmarks still work for the current session.
    }
  }, [saved, storageReady]);

  const toggleSaved = (slug: string) => {
    setSaved((current) => current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]);
  };

  const categoryCounts = useMemo(() => Object.fromEntries(
    journalCategories.map((item) => [item, item === "All stories" ? journalStories.length : journalStories.filter((story) => story.category === item).length])
  ) as Record<(typeof journalCategories)[number], number>, []);

  const filtered = useMemo(() => journalStories
    .filter((story) =>
      (category === "All stories" || story.category === category) &&
      (!savedOnly || saved.includes(story.slug)) &&
      `${story.title} ${story.dek} ${story.category}`.toLowerCase().includes(query.trim().toLowerCase())
    )
    .sort((a, b) => b.date.localeCompare(a.date)),
    [category, query, savedOnly, saved]
  );

  const featured = journalStories.find((story) => story.featured)!;
  const showFeatured = category === "All stories" && !query.trim() && !savedOnly;
  const visibleStories = showFeatured ? filtered.filter((story) => story.slug !== featured.slug) : filtered;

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
      <div className="journal-toolbar"><div><span className="eyebrow">Explore the journal</span><h2>Latest stories</h2></div><label className="journal-search"><Search size={16}/><input value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Search stories..." aria-label="Search journal stories"/></label></div>
      <div className="journal-filters" role="group" aria-label="Filter journal by category">
        {journalCategories.map((item)=><button type="button" key={item} className={category===item?"active":""} aria-pressed={category===item} onClick={()=>setCategory(item)}>{item}<span className="journal-filter-count">{categoryCounts[item]}</span></button>)}
        <button type="button" className={savedOnly?"active journal-saved-filter":"journal-saved-filter"} aria-pressed={savedOnly} onClick={()=>setSavedOnly(!savedOnly)}><Bookmark size={13}/> Saved ({saved.length})</button>
      </div>
      <div className="journal-results-line" aria-live="polite"><span>{visibleStories.length} {visibleStories.length===1?"story":"stories"}{category!=="All stories"?` in ${category}`:""}{query.trim()?` matching “${query.trim()}”`:""}</span>{(query.trim()||savedOnly||category!=="All stories")&&<button type="button" onClick={()=>{setCategory("All stories");setQuery("");setSavedOnly(false)}}>Clear filters ×</button>}</div>
      {visibleStories.length ? <div className="journal-grid">{visibleStories.map((story,index)=><article className="journal-card" key={story.slug}>
        <div className="journal-card-image"><Link href={`/journal/${story.slug}`}><Image src={story.image} alt={story.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw" loading="lazy"/></Link><span className="journal-card-index">{String(index+1).padStart(2,"0")}</span><button className={saved.includes(story.slug)?"journal-bookmark is-saved":"journal-bookmark"} type="button" aria-label={saved.includes(story.slug)?`Remove ${story.title} from saved stories`:`Save ${story.title}`} aria-pressed={saved.includes(story.slug)} onClick={()=>toggleSaved(story.slug)}><Bookmark size={16} fill={saved.includes(story.slug)?"currentColor":"none"}/></button></div>
        <div className="journal-card-copy"><div className="journal-card-kicker"><span>{story.category}</span><span>{story.date}</span></div><h3><Link href={`/journal/${story.slug}`}>{story.title}</Link></h3><p>{story.dek}</p><div className="journal-card-bottom"><span><Clock3 size={12}/> {story.readTime} min read</span><Link href={`/journal/${story.slug}`} aria-label={`Read ${story.title}`}>Read story <ArrowUpRight size={14}/></Link></div></div>
      </article>)}</div> : <div className="journal-empty"><span className="eyebrow">Nothing here just yet</span><h3>{savedOnly&&saved.length===0?"Your reading list is empty.":"No stories match that view."}</h3><p>{savedOnly&&saved.length===0?"Save an article with the bookmark icon and it will appear here.":"Try another category or clear your search."}</p><button type="button" onClick={()=>{setCategory("All stories");setQuery("");setSavedOnly(false)}}>Reset journal filters</button></div>}
    </section>
    <section className="journal-signoff"><span className="eyebrow">A slower scroll. A better read.</span><p>New perspectives, never noise.</p><Link href="/shop">Back to the collection <ArrowUpRight size={14}/></Link></section>
  </main>;
}
