const Hero = () => {
  return (
    <div id="home">
      <div className="container p-top-10 mb-5 text-center hero-section">
        <h1 className="mb-0 font-size">SRIRAM KANNAN</h1>
        <h3 className="fs-2 w-100 fw-bold mb-4">
          Frontend Developer | Full-Stack MERN Builder
        </h3>
        <p className="mb-4 px-3 px-md-0">
          I design in Figma and build responsive, interactive web applications
          with React, Tailwind CSS, and the MERN stack.
          <br />
          <br />- <span className="text-white">Based in Chennai, India.</span>
        </p>

        <div>
          <button
            onClick={() =>
              document
                .getElementById("project")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            View Projects
          </button>
          <button
            onClick={() =>
              document
                .getElementById("contact")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Contact
          </button>
          <button>
            <a
              href="https://github.com/SriramKannanV"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text)" }}
            >
              GitHub
            </a>
          </button>
        </div>

        <div className="mt-4">
          <p className="fs-7 hero-tag d-flex gap-2 align-center align-items-center">
            <span className="hero-badge-element"></span>
            Open to Opportunities
          </p>
        </div>
      </div>
      <div className="hero-element"></div>
      <div className="hero-element green d-none d-lg-block"></div>
    </div>
  );
};

export default Hero;
