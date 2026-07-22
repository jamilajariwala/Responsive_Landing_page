import React from "react";
import Navbar from "../compenent/landingpage/Navbar.jsx";
import Hero from "../compenent/landingpage/Hero.jsx";
import Feature from "../compenent/landingpage/Feature.jsx";
import HowItWorks from "../compenent/landingpage/HowItWorks.jsx";
import Pricing from "../compenent/landingpage/Pricing.jsx";
import Cta from "../compenent/landingpage/Cta.jsx";
import Footer from "../compenent/landingpage/Footer.jsx";

const Home=()=>{
    return(
        <div>
            <Navbar/>
            <section>
                <Hero/>
            </section>
            <section id='feature_section'>
                <Feature/>
            </section>
            <section id='howitworks_section'>
                <HowItWorks/>
            </section>
            <section id="pricing_section">
                <Pricing/>
            </section>
            <section>
                <Cta/>
            </section>
            <section>
                <Footer/>
            </section>
        </div>
    )
}

export default Home