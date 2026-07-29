import { SiteHeader } from "@/components/layout/SiteHeader";
import Link from "next/link";

export default function LibraryPage() {
  return <>
    <SiteHeader active="library" />
    <main className="placeholder-page">
      <p className="hero-label">Preview route</p>
      <h1>My Library</h1>
      <p>The supplied vanilla page contains navigation only. The full product concept is demonstrated on the home page.</p>
      <Link className="btn-primary" href="/#start-your-library">Return to the product tour</Link>
    </main>
  </>;
}
