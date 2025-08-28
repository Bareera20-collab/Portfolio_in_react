import React from "react";

function Home() {
  return (
    <div className="home" id="home">
      <div className="text">
        <h1>Hi, I am Bareera Mahmood</h1>
        <p>A Software Engineer and Web Developer.</p>
        <div className="btn">
          <a href="#project"><button>Projects</button></a>
          <a href="#contact"><button>Contact Me</button></a>
        </div>
      </div>
      <div className="image">
        <img src="/my_pic.jpg" alt="my picture" />
      </div>
    </div>
  );
}

export default Home;
