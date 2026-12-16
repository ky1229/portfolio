import './Hero.css';


const Hero = () => {
  return (
    
    <section id="hero" className="hero-section">
       <div className='header'>
          <a href="#projects" className='view'>View My Work</a>
          <a href="#about" className='about'>About Me</a>
          <a href="#contact" className='get' >Get In Touch</a>
        </div>
        
        <div className="greeting-row">
          <span className="greeting-pill">Hi! My name is</span>
           <div className="greeting-dots">
            <span className="glass-dot"></span>
            <span className="glass-dot"></span>
            <span className="glass-dot"></span>
          </div>
        </div>
<div className="hero-name-wrap">
  <h1 className="hero-name">J O V I N E</h1>
  <img
    src="/images/signature.png"
    alt=""
    aria-hidden="true"
    className="signature-img"
  />
</div>

<h3 className="hero-tagline">Let's make your idea come alive!</h3>
        
    </section>
  );
};

export default Hero;