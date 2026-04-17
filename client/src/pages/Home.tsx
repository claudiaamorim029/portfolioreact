/**
 * Home Page
 * Main page that composes all sections of the portfolio
 */

import Header from '@/components/Header';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1">
        <AboutSection />
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}
