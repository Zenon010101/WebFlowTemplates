
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import "../styles/about.css";


function About() {



    return (
        <main className="about">
            <section className="about-section">
                <h1>About Our Webflow Templates</h1>
                <p>
                    Collection of high-quality Webflow templates designed to help you build stunning websites quickly and easily. Our templates are crafted with attention to detail, ensuring a seamless user experience and modern design aesthetics.
                </p>
                <p>
                    Whether you're a designer, developer, or entrepreneur, our templates provide a solid foundation for your next project. Explore our collection and find the perfect template to bring your ideas to life.
                </p>
                <Link to="/templates" className="about-link">
                    Explore Templates
                </Link>
            </section>
        </main>
    );
}



export default About;