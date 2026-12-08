import "./styles/Global.css";
import "./App.css";

import Navbar from "./components/Navbar";
import About from "./components/About";
import Menu from "./components/Menu";
import Wines from "./components/Wines";
import Contact from "./components/Contact";
import Visit from "./components/Visit";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div className="wine-background" />

      <Navbar />
      <About />
      <Menu />
      <Wines />
      <Visit />
      <Contact />
      <Footer />
    </>
  );
}

export default App;