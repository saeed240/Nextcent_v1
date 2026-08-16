import React, { useRef } from "react";
import "./styles.scss";

//internal import
import { Illustration, Ellipse5, Ellipse6, Ellipse7, Register } from "..";

function Home({ formRef }) {
  const scrollToForm = () => {
    formRef?.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="hero" id="home">
      <h1 className="section-head">
        Lessons and insights <span className="highlight">from 8 years</span>
      </h1>

      <p className="description">
        Where to grow your business as a photographer: site or social media?
      </p>
      <button
        type="button"
        className="registered"
        onClick={scrollToForm}
        aria-label="Register for an account"
      >
        Register
      </button>

      <div className="dot" aria-label="Hero slider indicators">
        <button type="button" className="dot-btn" aria-label="View slide one">
          <img src={Ellipse5} alt="" aria-hidden="true" />
        </button>
        <button type="button" className="dot-btn" aria-label="View slide two">
          <img src={Ellipse6} alt="" aria-hidden="true" />
        </button>
        <button type="button" className="dot-btn" aria-label="View slide three">
          <img src={Ellipse7} alt="" aria-hidden="true" />
        </button>
      </div>
      <div className="hero-image">
        <img
          src={Illustration}
          alt="Illustration of a person using a computer"
        />
      </div>
    </div>
  );
}

export default Home;
