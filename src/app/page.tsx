import { Header, Footer } from '@/components/layout';
import {
  Hero,
  TopStories,
  CraftingExperiences,
  AIInAction,
  IndustriesServices,
  Insights,
  Careers,
} from '@/components/sections';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <TopStories />
        <CraftingExperiences />
        <AIInAction />
        <IndustriesServices />
        <Insights />
        <Careers />
      </main>
      <Footer />
    </>
  );
}
