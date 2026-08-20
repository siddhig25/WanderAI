import Navbar from "../components/navbar";
import Hero from "../components/Hero";
import Destinations from "../components/Destinations";
import WhyWanderAI from "../components/WhyWanderAI";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="h-20"></div>
      <Destinations />
      <div className="h-20"></div>
      <WhyWanderAI />
      <Footer />
    </>
  );
}

export default Home;
