import React from 'react';
import Reviews from '../components/Review';

import background from "../images/Pizza1.png";

const heroSectionStyle = {
  minHeight: "100vh",
  width: "100vw",
  backgroundImage: `url(${background})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  color: "white",
  textShadow: "2px 2px 8px #000",
};

const Home = () => {
  return (
    <div>
      {/* Section 1: Hero */}
      <section style={heroSectionStyle}>
        <h1 style={{ fontSize: "3em", margin: 0 }}>Pizza Lisa</h1>
        <button style={{
          padding: "1em 2em",
          fontSize: "1.2em",
          borderRadius: "8px",
          border: "none",
          background: "#ff5722",
          color: "white",
          cursor: "pointer",
          marginTop: "1.5em"
        }}>
          Contact Us
        </button>
      </section>
      <section >
        <h3 style={{ fontSize: "2em", paddingInline: "2em" }}>Our clients share their experience with us:</h3>
        <Reviews style={{ paddingInline: "2em" }} />
      </section>
    </div>
  );
}

export default Home;
