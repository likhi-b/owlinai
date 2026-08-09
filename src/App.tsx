import { Enquiry } from "./components/Enquiry";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Services } from "./components/Services";

export default function App() {
  return (
    <div className="grain">
      <Nav />
      <main>
        <Hero />
        <Services />
        <Enquiry />
      </main>
      <Footer />
    </div>
  );
}
