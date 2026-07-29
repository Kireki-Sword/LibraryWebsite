import { SiteHeader } from "@/components/layout/SiteHeader";
import Link from "next/link";

export default function SocialPage() {
  return <>
    <SiteHeader active="social" />
    <main className="placeholder-page">
      <p className="hero-label">Preview route</p>
      <h1>Social</h1>
      <p>The supplied vanilla page contains navigation only. The full product concept is demonstrated on the home page.</p>
      <Link className="btn-primary" href="/#start-your-library">Return to the product tour</Link>
    </main>
  </>;
}
