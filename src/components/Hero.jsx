export default function Hero() {
  return (
    <section className="hero container">

      <div className="hero-text zoom-in">

        <h3 className="zoom-in zoom-delay-1">
          Hello, I'm
        </h3>

        <h1 className="zoom-in zoom-delay-1">
          Vishnu <span>N B</span>
        </h1>

        <p className="zoom-in zoom-delay-2">
          Frontend Developer creating modern,
          responsive and visually stunning web
          applications using React.js, Next.js
          and Tailwind CSS.
        </p>

        <div className="hero-buttons zoom-in zoom-delay-2">

          <a href="/Vishnu_N B_Resume.pdf" download>
            <button className="primary-btn">
              Download CV
            </button>
          </a>

          <a href="#contact">
            <button className="secondary-btn">
              Contact Me
            </button>
          </a>

        </div>

      </div>

    </section>
  );
}