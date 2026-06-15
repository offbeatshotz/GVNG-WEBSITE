import Hero from './components/Hero';
import Links from './components/Links';
import About from './components/About';
import Roster from './components/Roster';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-brand-dark min-h-screen font-roboto-mono text-brand-light">
      <main className="container mx-auto px-4">
        <Hero />
        <Links />
        <About />
        <Roster />
      </main>
      <Footer />
    </div>
  );
}

export default App;
