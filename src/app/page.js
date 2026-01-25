import { Header } from "@/components/Header";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import "@/components/styles/home.css";
import { Projects } from "@/components/Projects";
import { projects } from "./portfolio";

export default function Home() {
  return (
    <div className="home">
      <Header />
      <About />
      <Projects />
      <Footer />
    </div>
  );
}
