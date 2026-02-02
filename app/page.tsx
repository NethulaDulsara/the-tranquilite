"use client";

import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import FeaturedRooms from "@/components/FeaturedRooms";
import AmenitiesSection from "@/components/AmenitiesSection";
import ReviewsSection from "@/components/ReviewsSection";
import ShowcaseSection from "@/components/ShowcaseSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <FeaturedRooms />
      <AmenitiesSection />
      <ReviewsSection />
      <ShowcaseSection />
      <CTASection />
    </>
  );
}
