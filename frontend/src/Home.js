import React from 'react';
import Reviews from './Review';

const backgroundUrl = ""; // Add your pizza photo URL here later

const homeStyle = {
  minHeight: "100vh",
  backgroundImage: `url(${backgroundUrl})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  color: "white",
  textShadow: "2px 2px 4px #000"
};

const Home = () => {
  return (
    <div style={homeStyle}>
      <h1>Pizza Nitza</h1>
      <p>Pizza catering by...</p>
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
      <Reviews />
    </div>
  );
}

export default Home;
