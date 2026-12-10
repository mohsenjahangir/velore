import type { Metadata } from "next";
import JournalExplorer from "@/components/JournalExplorer";
export const metadata: Metadata = { title: "The Journal — VELORE", description: "Style notes, culture, materials and the VELORE point of view." };
export default function JournalPage() { return <JournalExplorer />; }
