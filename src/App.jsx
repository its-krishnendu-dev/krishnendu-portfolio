import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import useTheme from "./hooks/useTheme";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import MyApproach from "./components/MyApproach";
import RatingSection from "./components/RatingSection";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <RatingSection />
        <MyApproach />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
