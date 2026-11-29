import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Hero } from "@/components/sections/Hero";
import { Sobre } from "@/components/sections/Sobre";
import { Servicos } from "@/components/sections/Servicos";
import { Avaliacoes } from "@/components/sections/Avaliacoes";
import { Contato } from "@/components/sections/Contato";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <Avaliacoes />
        <Contato />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
