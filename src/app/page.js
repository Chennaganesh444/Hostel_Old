import About from "@/componets/About";
import Contact from "@/componets/Contact";
import Footer from "@/componets/Footer";
import Header from "@/componets/Header";
import Hero from "@/componets/Hero";
import Services from "@/componets/Services";
import Team from "@/componets/Team";
import OurValues from "@/componets/Testimonials";
import Testimonials from "@/componets/Testimonials";
import Image from "next/image";

export default function Home() {
  return (
   <div>
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Team />
        <OurValues />
        <Contact />
      </main>
    </div>
   </div>
  );
}
