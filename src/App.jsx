import { useScrollReveal } from './hooks/useScrollReveal';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { CursorGlow } from './components/ui/CursorGlow';
import { SoundEffects } from './components/ui/SoundEffects';

function App() {
  useScrollReveal();

  return (
    <>
      <CursorGlow />
      <SoundEffects />
      <Nav />
      <main id="main-content" tabIndex="-1" style={{ outline: 'none' }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
      </main>
      <Footer />
    </>
  );
}

export default App;
