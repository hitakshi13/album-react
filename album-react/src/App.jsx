import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Album from "./components/Album";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-dark text-light min-vh-100">
      <Navbar />
      <Hero />
      <Album />
      <Footer />
    </div>
  );
}

export default App;
