import { Routes, Route } from "react-router-dom";
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FlashSales from "./components/FlashSales";
import Categories from "./components/Categories";
import BestSelling from "./components/BestSelling";
import NewArrival from "./components/NewArrival";
import Footer from "./components/Footer";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Settings from "./pages/Settings";
import ChangePassword from "./pages/ChangePassword";
import VitalTask from "./pages/VitalTask";
import MyTask from "./pages/MyTask";
import TaskCategories from "./pages/TaskCategories";
import Help from "./pages/Help";
import NotFound from "./pages/NotFound";

import "./App.css";
import "./responsive.css";
function Home() {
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

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="*" element={<NotFound />} />
      <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/settings"
  element={
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  }
/>
<Route
  path="/change-password"
  element={
    <ProtectedRoute>
      <ChangePassword />
    </ProtectedRoute>
  }
/>
<Route
  path="/vital-task"
  element={
    <ProtectedRoute>
      <VitalTask />
    </ProtectedRoute>
  }
/>
<Route
  path="/my-task"
  element={
    <ProtectedRoute>
      <MyTask />
    </ProtectedRoute>
  }
/>
<Route
  path="/task-categories"
  element={
    <ProtectedRoute>
      <TaskCategories />
    </ProtectedRoute>
  }
/>
<Route
  path="/help"
  element={
    <ProtectedRoute>
      <Help />
    </ProtectedRoute>
  }
/>

    </Routes>
  );
}