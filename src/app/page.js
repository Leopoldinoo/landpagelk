import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import FeaturedProducts from "@/components/FeaturedProducts";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#0D0D0D] text-white overflow-x-hidden">
      <Header />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <About />
      <Stats />
      <Contact />
      <Footer />
    </main>
  );
}