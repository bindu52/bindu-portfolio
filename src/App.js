import './App.css';
import Header from './header';
import Footer from './footer';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import Skills from './Skills';
 import Contact from './Contact';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
