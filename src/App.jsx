import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import Suites from "./pages/Suites/Suites";
import Experiences from './pages/Experiences/Exp'; 
import GettingHere from "./pages/GettingHere/GettingHere";
import './App.scss';

function RouteReset() {
   const { pathname } = useLocation();
   const pagePath = pathname.replace(/^\/suites\/[^/]+\/?$/, "/suites");

   useEffect(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
   }, [pagePath]);

   return null;
}

function App() {
   return (
      <BrowserRouter>
         <RouteReset />
         <div className="page">
            <a className="skip-link" href="#main-content">Skip to content</a>
            <Header />
            <main id="main-content" tabIndex={-1}>
               <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/suites" element={<Suites />} />
                  <Route path="/suites/:suiteSlug" element={<Suites />} />
                  <Route path="/experiences" element={<Experiences />} />
                  <Route path="/getting-here" element={<GettingHere />} />
                  <Route path="*" element={<Home />} />
               </Routes>
            </main>
            <Footer />
         </div>
      </BrowserRouter>
  );
}

export default App;


