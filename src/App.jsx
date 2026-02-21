import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import WhyChooseUs from "./pages/WhyChooseUs";
import Inspiration from "./pages/Inspiration";
import Courses from "./sections/Courses";
import BatchTimings from "./pages/BatchTimings";
import Achievements from "./pages/Achievements";
import StudentResults from "./sections/StudentResults";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

function App() {
  return (
    <div className="font-body">
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs/>
      <Inspiration/>
      <Courses/>
      <BatchTimings/>
      <StudentResults/>
      <Achievements/>
      <Contact/>
      <Footer/>
      <FloatingWhatsApp/>


    </div>
  );
}

export default App;