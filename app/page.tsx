import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import PlayerProfile from '@/components/PlayerProfile';
import PerformanceStats from '@/components/PerformanceStats';
import ClubSection from '@/components/ClubSection';
import MatchHighlights from '@/components/MatchHighlights';
import HighlightsGrid from '@/components/HighlightsGrid';
import CareerTimeline from '@/components/CareerTimeline';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-black">
        <Hero />
        <PlayerProfile />
        <PerformanceStats />
        <ClubSection />
        <MatchHighlights />
        <HighlightsGrid />
        <CareerTimeline />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
