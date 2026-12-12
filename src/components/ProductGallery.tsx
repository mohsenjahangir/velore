"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ name, images }: { name: string; images: string[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="gallery" style={{ display: "block" }}>
      <div
        className="gallery-main"
        style={{ position: "relative", width: "100%", aspectRatio: "0.82", background: "#eeeae2", overflow: "hidden" }}
      >
        <Image
          src={images[active] ?? images[0]}
          alt={`${name} — view ${active + 1} of ${images.length}`}
          fill
          priority
          sizes="(max-width: 640px) 100vw, 55vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      {images.length > 1 && (
        <div
          className="gallery-thumbs"
          role="group"
          aria-label={`${name} images`}
          style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 10, marginTop: 12 }}
        >
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              className={active === index ? "selected" : ""}
              onClick={() => setActive(index)}
              aria-label={`View image ${index + 1}`}
              aria-pressed={active === index}
              style={{
                position: "relative",
                aspectRatio: "0.82",
                padding: 0,
                border: active === index ? "1px solid #222" : "1px solid transparent",
                background: "#eeeae2",
                overflow: "hidden",
              }}
            >
              <Image src={src} alt="" fill sizes="100px" style={{ objectFit: "cover" }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
