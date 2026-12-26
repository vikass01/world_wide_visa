import SocialMenu from "./component/SocialMenu";
import VisaServices from "./component/VisaServices";
import { Home, About, NavNew, Footer, StudyPage } from "./component/Portal";
import Tours from "./Tours";
import Contact from "./component/contact/Contact";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import React from "react";
import MedicalGuide from "./component/universities/MedicalGuide";
import guides from "./component/universities/guides.json";
import Gallery from "./component/Gallery";

import "./portal.css";
function App() {
  return (
    <Router>
      <NavNew />

      <Routes>
        <Route path="/study" element={<StudyPage />} />
        <Route path="/services" element={<VisaServices />} />
        <Route path="/about" element={<About />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/mbbs/:id" element={<MedicalGuide />} />
        {Object.keys(guides).map((id) => (
          <Route
            key={id}
            path={"/mbbsin" + id}
            element={<Navigate replace to={"/mbbs/" + id} />}
          />
        ))}
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <SocialMenu />
    </Router>
  );
}

export default App;
