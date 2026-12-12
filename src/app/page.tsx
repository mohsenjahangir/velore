"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import CollectionOrbit from "@/components/CollectionOrbit";
import { products } from "@/data/products";

const categories = [
  { name: "Outerwear", number: "01", image: "photo-1539109136881-3be0616acf4b", note: "Layers with presence", filter: "Outerwear" },
  { name: "Knitwear", number: "02", image: "photo-1576566588028-4147f3842f27", note: "Softness, considered", filter: "Knitwear" },
  { name: "Tops & shirts", number: "03", image: "photo-1596755389378-c31d21fd1273", note: "Everyday foundations", filter: "Tops" },
  { name: "Trousers & denim", number: "04", image: "photo-1594633312681-425c7b97ccd1", note: "A better fit, every day", filter: "Trousers" },
  { name: "Bags", number: "05", image: "photo-1590874103328-eac38a683ce7", note: "Made to go places", filter: "Accessories" },
  { name: "Jewelry & details", number: "06", image: "photo-1617038220319-276d3cfab638", note: "The finishing touch", filter: "Accessories" },
];

export default function Home() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  const handleNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterMessage("Thanks for joining us. This demo stores no email addresses.");
    setNewsletterEmail("");
  };

  return (
    <>
      <div className="announcement-bar"><span>COMPLIMENTARY SHIPPING ON ORDERS OVER $300</span><span>THE NEW STANDARD OF EVERYDAY</span></div>

      <section className="hero hero--campaign" aria-labelledby="home-hero-title">
        <div className="hero-copy hero-copy--campaign">
          <span className="eyebrow hero-index">THE VELORE POINT OF VIEW / 2026</span>
          <h1 id="home-hero-title" className="serif">Less, but<br/><em>better.</em></h1>
          <p>Thoughtful pieces. Beautiful proportions. A wardrobe designed to feel like you — every day.</p>
          <Link href="/shop" className="button button--campaign">Explore the collection <span>↗</span></Link>
          <span className="hero-note">CONSIDERED DESIGN · EVERYDAY CONFIDENCE</span>
        </div>
        <div className="hero-visual">
          <Image
            className="hero-background"
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=90"
            alt="Editorial fashion campaign featuring a contemporary street-style look"
            fill
            priority
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 58vw, 60vw"
          />
          <span className="hero-visual-caption">THE NEW SEASON / VELORE</span>
          <span className="hero-visual-index">01 — 06</span>
        </div>
      </section>

      <CollectionOrbit products={products}/>

      <section className="section container category-section">
        <div className="section-head">
          <div><span className="eyebrow">A wardrobe, edited</span><h2>Find your everyday.</h2></div>
          <Link href="/shop" className="text-link">Explore all categories <span>↗</span></Link>
        </div>
        <div className="category-grid--editorial">
          {categories.map((category) => (
            <Link className="category-tile" key={category.name} href={`/shop?category=${category.filter}`}>
              <Image src={`https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=900&q=88`} alt={category.name} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 30vw"/>
              <span className="category-number">{category.number}</span>
              <span className="category-copy"><span className="category-title">{category.name}</span><span className="category-note">{category.note}</span></span>
              <span className="category-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section container featured-section">
        <div className="section-head">
          <div><span className="eyebrow">The pieces worth keeping</span><h2>Quietly iconic.</h2></div>
          <Link href="/shop" className="text-link">Shop the collection <span>↗</span></Link>
        </div>
        <ProductGrid items={products.filter((product) => product.isBestSeller).slice(0, 4)}/>
      </section>

      <section className="manifesto" id="story">
        <div className="manifesto-image">
          <Image src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=88" alt="Friends sharing an everyday fashion moment" fill sizes="(max-width: 700px) 100vw, 50vw"/>
          <span>THE EVERYDAY, REIMAGINED</span>
        </div>
        <div className="manifesto-copy">
          <span className="eyebrow">Our philosophy</span>
          <h2>Style is not<br/>about more.<br/><em>It&apos;s about you.</em></h2>
          <p>We make room for the pieces that earn their place. Considered silhouettes, lasting materials and details that feel right — not just for a moment, but for the everyday.</p>
          <Link href="/shop" className="manifesto-link">A closer look at VELORE <span>↗</span></Link>
          <span className="manifesto-index">02 — THE WAY WE SEE IT</span>
        </div>
      </section>

      <section className="journal-home container">
        <div className="journal-home-image">
          <Image src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=88" alt="A carefully edited wardrobe in soft neutral tones" fill sizes="(max-width: 700px) 100vw, 50vw"/>
        </div>
        <div className="journal-home-copy">
          <span className="eyebrow">The VELORE journal · Issue 01</span>
          <h2>Good style starts<br/>with a point of <em>view.</em></h2>
          <p>Notes on personal style, materials, culture and the small choices that make a wardrobe your own.</p>
          <Link href="/journal" className="journal-read-link">Explore the journal <span>↗</span></Link>
          <span className="journal-home-index">READ WELL. CHOOSE THOUGHTFULLY.</span>
        </div>
      </section>

      <section className="newsletter">
        <span className="eyebrow">A little note from us</span>
        <h2>Make room for good things.</h2>
        <p>First looks, new collections and considered inspiration. Nothing more, nothing less.</p>
        <form className="newsletter-form" onSubmit={handleNewsletter}>
          <input name="email" type="email" placeholder="Your email address" value={newsletterEmail} onChange={(event) => setNewsletterEmail(event.target.value)} required aria-label="Email address"/>
          <button type="submit">Join the list <span>↗</span></button>
        </form>
        {newsletterMessage && <p className="newsletter-feedback" role="status">{newsletterMessage}</p>}
      </section>
    </>
  );
}
