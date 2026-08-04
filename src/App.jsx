import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-stone-100">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-10rem] top-[-6rem] h-80 w-80 rounded-full bg-amber-400/16 blur-3xl" />
        <div className="absolute right-[-7rem] top-32 h-96 w-96 rounded-full bg-sky-400/14 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-orange-300/10 blur-3xl" />
      </div>

      <Navbar />
      <main className="relative">
        <Home />
      </main>
      <Footer />
    </div>
  );
}

export default App;
