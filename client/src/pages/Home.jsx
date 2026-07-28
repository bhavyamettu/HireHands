import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Categories from "../components/Categories/Categories";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import PopularWorkers from "../components/PopularWorkers/PopularWorkers";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <HowItWorks />
      <PopularWorkers />
      <Footer />
    </>
  );
}

export default Home;