import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const Home = lazy(() => import("./pages/Home"));
const Store = lazy(() => import("./pages/Store"));
const Mac = lazy(() => import("./pages/Mac"));
const IPhone = lazy(() => import("./pages/iPhone"));
const IPad = lazy(() => import("./pages/iPad"));
const Watch = lazy(() => import("./pages/Watch"));
const AirPods = lazy(() => import("./pages/AirPods"));
const Tv = lazy(() => import("./pages/Tv-home"));
const Entertainment = lazy(() => import("./pages/Entertainment"));
const Accessories = lazy(() => import("./pages/Accessories"));
const Support = lazy(() => import("./pages/Support"));

import "./App.css";

function renderPage(Page) {
  return (
    <Suspense fallback={<div className="grid min-h-[70vh] place-items-center" role="status">Loading…</div>}>
      <Page />
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="pt-11">
        <Routes>
          <Route path="/" element={renderPage(Home)} />
          <Route path="/store" element={renderPage(Store)} />
          <Route path="/mac" element={renderPage(Mac)} />
          <Route path="/iphone" element={renderPage(IPhone)} />
          <Route path="/ipad" element={renderPage(IPad)} />
          <Route path="/watch" element={renderPage(Watch)} />
          <Route path="/airpods" element={renderPage(AirPods)} />
          <Route path="/tv-home" element={renderPage(Tv)} />
          <Route path="/entertainment" element={renderPage(Entertainment)} />
          <Route path="/accessories" element={renderPage(Accessories)} />
          <Route path="/support" element={renderPage(Support)} />
          <Route path="*" element={<main className="grid min-h-[70vh] place-items-center px-6 text-center"><div><h1 className="text-4xl font-semibold">Page not found</h1><p className="mt-3 text-gray-600">The page you are looking for is not available.</p></div></main>} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}
