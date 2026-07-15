import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TeamInfo from "./components/TeamInfo";
import Roster from "./components/Roster";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="site-background text-white">
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <TeamInfo />
        <Roster />
        <Footer />
      </div>
    </main>
  );
}