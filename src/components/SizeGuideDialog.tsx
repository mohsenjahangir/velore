"use client";

import { useRef } from "react";
import { useModalBehavior } from "@/hooks/useModalBehavior";

const ROWS = [
  ["XS", "80–84", "62–66", "86–90"],
  ["S", "85–89", "67–71", "91–95"],
  ["M", "90–94", "72–76", "96–100"],
  ["L", "95–101", "77–83", "101–107"],
  ["XL", "102–108", "84–90", "108–114"],
];

export default function SizeGuideDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLElement>(null);
  useModalBehavior(ref, open, onClose);
  if (!open) return null;
  return (
    <div
      className="size-guide-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={ref}
        className="size-guide-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="size-guide-title"
        tabIndex={-1}
      >
        <button type="button" className="size-guide-close" onClick={onClose} aria-label="Close size guide">
          ×
        </button>
        <span className="eyebrow">FIND YOUR FIT</span>
        <h2 id="size-guide-title">Size guide</h2>
        <p>Use this general guide as a starting point. Fit can vary by style and silhouette.</p>
        <table>
          <thead>
            <tr>
              <th scope="col">Size</th>
              <th scope="col">Chest</th>
              <th scope="col">Waist</th>
              <th scope="col">Hip</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([size, ...cells]) => (
              <tr key={size}>
                <th scope="row">{size}</th>
                {cells.map((cell, index) => (
                  <td key={index}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <small>Measurements in centimetres. This is a demo size reference, not garment-specific sizing.</small>
      </section>
    </div>
  );
}
