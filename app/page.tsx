import HeroSection from "../components/HeroSection";
import CVSection from "../components/CVSection";
import RecentBlogs from "../components/RecentBlogs";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <RecentBlogs />
      <CVSection />
    </main>
  );
}
