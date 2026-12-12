"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/data/products";
import RecentlyViewed from "@/components/RecentlyViewed";
import CollectionOrbit from "@/components/CollectionOrbit";
import HomeDiscovery from "@/components/HomeDiscovery";
import CapsulePlanner from "@/components/CapsulePlanner";

const categories = [
  { name: "Outerwear", number: "01", image: "photo-1539109136881-3be0616acf4b", note: "Coats, jackets & layers", filter: "Outerwear" },
  { name: "Knitwear", number: "02", image: "photo-1576566588028-4147f3842f27", note: "Soft textures, everyday warmth", filter: "Knitwear" },
  { name: "Tops & shirts", number: "03", image: "photo-1596755389378-c31d21fd1273", note: "The foundations of a good outfit", filter: "Tops" },
  { name: "Trousers & denim", number: "04", image: "photo-1594633312681-425c7b97ccd1", note: "Easy fits, considered details", filter: "Trousers" },
  { name: "Bags", number: "05", image: "photo-1590874103328-eac38a683ce7", note: "Everyday carry, elevated", filter: "Accessories" },
  { name: "Jewelry & details", number: "06", image: "photo-1617038220319-276d3cfab638", note: "The finishing touches", filter: "Accessories" },
];
const gallerySlugs = ["longline-trench-coat", "textured-alpaca-cardigan", "draped-satin-blouse", "pleated-wide-leg-trouser", "structured-shoulder-bag", "sculptural-hoop-earrings"];
const galleryProducts = gallerySlugs.map((slug) => products.find((product) => product.slug === slug)).filter((product): product is (typeof products)[number] => Boolean(product));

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
      <div className="announcement-bar">
        <span>COMPLIMENTARY SHIPPING ON ORDERS OVER $200</span>
        <span>THE NEW STANDARD OF EVERYDAY</span>
      </div>

      <section className="hero hero--campaign" aria-labelledby="home-hero-title">
        <div className="hero-copy hero-copy--campaign">
          <span className="eyebrow hero-index">THE VELORE POINT OF VIEW / 2026</span>
          <h1 id="home-hero-title" className="serif">Wear what<br/>moves <em>you.</em></h1>
          <p>Thoughtful pieces. Beautiful proportions. A wardrobe that feels like you — today, tomorrow, always.</p>
          <Link href="/shop" className="button button--campaign">Discover the collection <span>↗</span></Link>
          <span className="hero-note">CONSIDERED DESIGN. EVERYDAY CONFIDENCE.</span>
        </div>
        <div className="hero-visual">
          <Image
            className="hero-background"
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=88"
            alt="Contemporary women's fashion campaign"
            fill
            priority
            sizes="(max-width: 700px) 100vw, 56vw"
          />
          <span className="hero-visual-caption">THE NEW SEASON / VELORE</span>
        </div>
      </section>

      <div className="brand-strip">
        <span>LESS, BUT BETTER</span><b>✳</b><span>MADE TO BE LIVED IN</span><b>✳</b><span>STYLE WITHOUT THE NOISE</span><b>✳</b><span>LESS, BUT BETTER</span>
      </div>

      <CollectionOrbit products={products} />

      <section className="section container category-section">
        <div className="section-head">
          <div><span className="eyebrow">A wardrobe, edited</span><h2>Find your everyday.</h2></div>
          <Link href="/shop" className="text-link">Explore all categories <span>↗</span></Link>
        </div>
        <div className="category-grid category-grid--editorial">
          {categories.map((category) => (
            <Link className="category-tile" key={category.name} href={`/shop?category=${category.filter}`}>
              <Image src={`https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=900&q=90`} alt={category.name} fill sizes="(max-width: 640px) 50vw, 25vw" />
              <span className="category-number">{category.number}</span>
              <span className="category-copy"><span className="category-title">{category.name}</span><span className="category-note">{category.note}</span></span>
              <span className="category-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section container gallery-section">
        <div className="section-head">
          <div><span className="eyebrow">A closer look at the collection</span><h2>The VELORE gallery.</h2></div>
          <Link href="/shop" className="text-link">Shop the full collection <span>↗</span></Link>
        </div>
        <div className="gallery-grid">
          {galleryProducts.map((product, index) => (
            <Link className={`gallery-card gallery-card--${index + 1}`} href={`/products/${product.slug}`} key={product.id}>
              <Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 50vw, 33vw" />
              <span className="gallery-card-overlay"><span>{product.category}</span><strong>{product.name}</strong><i>Explore ↗</i></span>
            </Link>
          ))}
        </div>
      </section>

      <HomeDiscovery products={products} />
      <CapsulePlanner products={products} />

      <section className="section container featured-section">
        <div className="section-head">
          <div><span className="eyebrow">The pieces worth keeping</span><h2>Quietly iconic.</h2></div>
          <Link href="/shop" className="text-link">Shop bestsellers <span>↗</span></Link>
        </div>
        <ProductGrid items={products.filter((product) => product.isBestSeller).slice(0, 4)} />
      </section>

      <section className="manifesto">
        <div className="manifesto-image">
          <Image src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=90" alt="Friends in effortless contemporary style" fill sizes="55vw" />
          <span>THE EVERYDAY, REIMAGINED</span>
        </div>
        <div className="manifesto-copy">
          <span className="eyebrow">Our philosophy</span>
          <h2>Style is not<br />about more.<br /><em>It's about you.</em></h2>
          <p>We make room for the pieces that earn their place. Considered silhouettes, lasting materials and details that feel right — not just for a moment, but for the everyday.</p>
          <Link href="/shop" className="manifesto-link">A closer look at VELORE <span>↗</span></Link>
          <span className="manifesto-index">02 — THE WAY WE SEE IT</span>
        </div>
      </section>

      <section className="section container new-section">
        <div className="section-head">
          <div><span className="eyebrow">Fresh into your rotation</span><h2>New, not ordinary.</h2></div>
          <Link href="/shop?sort=new" className="text-link">Discover new arrivals <span>↗</span></Link>
        </div>
        <ProductGrid items={products.filter((product) => product.isNew)} />
      </section>

      <section className="journal-home container">
        <div className="journal-home-image"><Image src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=88" alt="A carefully edited wardrobe in soft neutral tones" fill sizes="(max-width: 700px) 100vw, 48vw"/></div>
        <div className="journal-home-copy"><span className="eyebrow">The VELORE journal · Issue 01</span><h2>Good style starts<br/>with a point of <em>view.</em></h2><p>Notes on personal style, materials, culture and the small choices that make a wardrobe your own.</p><Link href="/journal" className="journal-read-link">Explore the journal <span>↗</span></Link><span className="journal-home-index">READ WELL. CHOOSE THOUGHTFULLY.</span></div>
      </section>

      <RecentlyViewed />
      <section className="newsletter">
        <span className="eyebrow">A little note from us</span>
        <h2>Make room for good things.</h2>
        <p>First looks, new collections and considered inspiration. Nothing more, nothing less.</p>
        <form className="newsletter-form" onSubmit={handleNewsletter}>
          <input name="email" type="email" placeholder="Your email address" value={newsletterEmail} onChange={(event) => setNewsletterEmail(event.target.value)} required aria-label="Email address" />
          <button type="submit">Join the list <span>↗</span></button>
        </form>
        {newsletterMessage && <p className="newsletter-feedback" role="status">{newsletterMessage}</p>}
      </section>
    </>
  );
}
