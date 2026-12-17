import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FlashSales from "./components/FlashSales";
import Categories from "./components/Categories";
import BestSelling from "./components/BestSelling";
import NewArrival from "./components/NewArrival";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <FlashSales />
        <hr className="divider" />
        <Categories />
        <hr className="divider" />
        <BestSelling />
        <NewArrival />
      </main>
      <Footer />
    </>
  );
}