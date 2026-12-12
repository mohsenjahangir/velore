import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { relatedProducts } from "@/lib/catalog";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import ProductGallery from "@/components/ProductGallery";
import ProductGrid from "@/components/ProductGrid";
import ProductPurchasePanel from "@/components/ProductPurchasePanel";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "Piece not found" };
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${product.name} — ${SITE_NAME}`,
      description: product.description,
      url: `/products/${product.slug}`,
      images: [{ url: product.image, alt: product.name }],
    },
    twitter: { card: "summary_large_image", title: product.name, description: product.description, images: [product.image] },
  };
}

export default async function ProductDetail({ params }: Params) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    category: product.category,
    url: `${SITE_URL}/products/${product.slug}`,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.price.toFixed(2),
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <main className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="detail">
        <ProductGallery name={product.name} images={product.images} />
        <div className="detail-info">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/shop">Shop</Link> /{" "}
            <Link href={`/shop?category=${product.category}`}>{product.category}</Link>
          </nav>
          <span className="eyebrow">THE VELORE EDIT</span>
          <h1>{product.name}</h1>
          <div className="detail-price">${product.price.toFixed(2)}</div>
          <p className="detail-desc">{product.description}</p>
          <ProductPurchasePanel product={product} />
          <div className="detail-assurance">
            <span>↗ Thoughtful design</span>
            <span>◇ Secure demo checkout</span>
            <span>□ Easy returns policy</span>
          </div>
        </div>
      </div>
      <section className="related">
        <div className="section-head">
          <div>
            <span className="eyebrow">Complete the edit</span>
            <h2>You may also like</h2>
          </div>
        </div>
        <ProductGrid items={relatedProducts(products, product)} />
      </section>
    </main>
  );
}
