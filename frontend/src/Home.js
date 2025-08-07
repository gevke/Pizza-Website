import React from 'react';
import Reviews from './Review';

import background from "./images/Pizza1.png";

const heroSectionStyle = {
  minHeight: "90vh",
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

const section2Style = {
  width: "100vw",
  background: "#fff",
  color: "#222",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "2em 0",
  fontSize: "1.4em",
  fontWeight: "bold",
  boxShadow: "0 2px 8px #0001"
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
      {/* Section 2: White background for description */}
      <section style={section2Style}>
        Pizza catering by...
      </section>
      {/* Section 3: Reviews (unchanged) */}
      <section>
        <Reviews />
      </section>
    </div>
  );
}

export default Home;
