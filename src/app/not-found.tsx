import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container empty-state">
      <span className="eyebrow">404</span>
      <h2>Piece not found</h2>
      <p>The page you are looking for has moved or never existed.</p>
      <Link href="/shop" className="button">
        Back to shop
      </Link>
    </main>
  );
}
