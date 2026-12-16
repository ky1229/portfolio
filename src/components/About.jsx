import './About.css';

const aboutCards = [
  {
    title: 'My Story',
    text: "I'm a fourth-year BSIT student at Cavite State University – Naic. I work as a freelancer in web application development and digital arts, take part in our school organizations, and recently joined the DICT Philippine Startup Challenge. I'm open to opportunities that help me grow as a web developer and as a person.",  
  },
  {
    title: 'Web Applications',
    text: "I build web applications with PHP, MySQL, HTML, CSS, and JavaScript, and I'm now learning React. My capstone, PROGRESS, is a web system for the Municipal Engineering Office of Ternate that tracks infrastructure projects on a map and gives citizens a public portal to follow progress and send concerns.",
    image: '/images/progress-map.JPG',
    alt: 'screenshot of the PROGRESS project map'
  },
  {
    title: 'Digital Arts',
    text: "I use sketchbook.apk to make digital Illustrations both portraist and landscape.",
    image: '/images/sunset.png',
    alt: 'sunset'
  },
];


const techs = [
  {name:'HTML', icon: '/images/html.svg'},
  {name:'CSS', icon: '/images/css.svg'},
  {name:'JavaScript', icon: '/images/js.svg'},
  {name:'PHP', icon: '/images/php.svg'},
  {name:'MySQL', icon: '/images/mysql.svg'},
  {name:'React', icon: '/images/react.svg'},
  {name:'Figma', icon: '/images/figma.svg'},
]


const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-content">
        <h2 className="section-title">About Me</h2>

        <div className="tech-marquee" aria-label="Technologies I use">
          <ul className="tech-track">
            {[...techs, ...techs].map((tech, i) => (
              <li key={`${tech.name}-${i}`} aria-hidden={i >= techs.length}>
                <img src={tech.icon} alt="" width="30" height="30" />
                {tech.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="what-i-do">
          {aboutCards.map((item) => (
            <article key={item.title} className="do-card">
              {item.image && (
                <img className="do-card-img" src={item.image} alt={item.alt} loading="lazy" />
              )}
              <div className="do-card-body">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="about-closing">Pleased to meet you!</p>
      </div>
    </section>
  );
};

export default About;