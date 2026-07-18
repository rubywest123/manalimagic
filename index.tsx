import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll } from "@/components/manali/SmoothScroll";
import { CursorGlow } from "@/components/manali/CursorGlow";
import { ScrollProgress } from "@/components/manali/ScrollProgress";
import { Navbar } from "@/components/manali/Navbar";
import { Hero } from "@/components/manali/Hero";
import { FeaturedDestinations } from "@/components/manali/FeaturedDestinations";
import { Hotels } from "@/components/manali/Hotels";
import { Restaurants } from "@/components/manali/Restaurants";
import { AdventureActivities } from "@/components/manali/AdventureActivities";
import { Camps } from "@/components/manali/Camps";
import { Itineraries } from "@/components/manali/Itineraries";
import { MapsLocations } from "@/components/manali/MapsLocations";
import { CommunityReviews } from "@/components/manali/CommunityReviews";
import { About } from "@/components/manali/About";
import { Footer } from "@/components/manali/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Explore Manali — Discover the Magic of the Himalayas" },
      {
        name: "description",
        content:
          "Plan your perfect Himalayan adventure. Cinematic guides to Manali's destinations, hotels, restaurants, adventure activities, camps, itineraries, maps, community stories and more.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main className="relative">
        <Hero />
        <FeaturedDestinations />
        <Hotels />
        <Restaurants />
        <AdventureActivities />
        <Camps />
        <Itineraries />
        <MapsLocations />
        <CommunityReviews />
        <About />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
