import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Buildfordeveloper from "./sections/Buildfordeveloper";
import CollaborateGit from "./sections/CollaborateGit";
import SecureLocal from "./sections/SecureLocal";
import EffortlessScale from "./sections/EffortlessScale";
import TrustedBy from "./sections/TrustedBy";
import CustomerTestimonial from "./sections/CustomerTestimonial";
import FAQSection from "./sections/Faqs";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Buildfordeveloper/>
      <CollaborateGit/>
      <SecureLocal/>
      <EffortlessScale/>
      <TrustedBy/>
      <CustomerTestimonial/>
      <FAQSection/>
     <Footer/>
      <div className="container mx-auto p-8">
        {/* other sections */}
      </div>
    </div>
  );
};

export default App;
