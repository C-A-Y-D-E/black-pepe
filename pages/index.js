import { Montserrat } from "next/font/google";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Token from "@/components/Token";
import Buy from "@/components/Buy";
import Join from "@/components/Join";
import Partners from "@/components/Partners";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export default function Home() {
  return (
    <main className={`${montserrat.variable} font-montserrat overflow-hidden `}>
      <Hero />
      <About />
      <Token />
      <Buy />
      <Partners />
      <Join />
    </main>
  );
}
