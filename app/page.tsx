import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Speakers } from "@/components/speakers";
import { Tracks } from "@/components/tracks";
import { LightningTalks } from "@/components/lightning-talks";
import { Venue } from "@/components/venue";
import { Cfp } from "@/components/cfp";
import { Sponsors } from "@/components/sponsors";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Speakers />
      <Tracks />
      <LightningTalks />
      <Venue />
      <Cfp />
      <Sponsors />
      <Footer />
    </main>
  );
}
