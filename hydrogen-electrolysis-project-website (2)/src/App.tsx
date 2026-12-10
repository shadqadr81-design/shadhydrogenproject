import { Applications } from "./sections/Applications";
import { Lab } from "./sections/Lab";
import { Advantages, Challenges, Footer, Hero, Nav, Process, Schools } from "./sections/Rest";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
      <Nav />
      <main>
        <Hero />
        <Schools />
        <Lab />
        <Process />
        <Applications />
        <Advantages />
        <Challenges />
      </main>
      <Footer />
    </div>
  );
}
