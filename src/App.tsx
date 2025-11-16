import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeatureCards } from './components/FeatureCards';
import { VisionGallery } from './components/VisionGallery';
import { Workflow } from './components/Workflow';
import { VideoSection } from './components/VideoSection';
import { Resources } from './components/Resources';
import { Templates } from './components/Templates';
import { Community } from './components/Community';
import { Articles } from './components/Articles';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <FeatureCards />
        <VisionGallery />
        <Workflow />
        <VideoSection />
        <Resources />
        <Templates />
        <Community />
        <Articles />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;