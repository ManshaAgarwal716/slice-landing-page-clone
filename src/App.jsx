import Navbar from "./components/navbar";
import Hero from "./components/hero";
import FeatureIntro from "./components/feature";
import FeatureCard from "./components/featureCard";
import SliceFooter from "./components/footer";
import "./index.css";
function App() {
  return (
    <div className="bg-blue-500 min-h-screen">
      <Navbar />
      <Hero />
      <FeatureIntro />
      <FeatureCard />
      <SliceFooter />

    </div>
  );
}

export default App;
