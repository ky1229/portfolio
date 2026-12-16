import React, {useState} from 'react';
import './Projects.css';

const projectList = [
    {
        title: 'PROGRESS',
        description: 'Design for Public transparency and accountability of Municipal Infrastructure projects',
        tech: ['PHP', 'MySQL', 'Leaflet.js', 'CHart.js', 'HTML', 'CSS', 'JavaScript'],
        codelink: 'https://github.com/ky1229/PROGRESS-system',
        image: '/images/progress.JPG',
    },
    {
        title: 'AEGIS',
        description: 'A simple Ai assistant allowing users to communicate make folders of modules and create a simple quiz',
        tech: ['React', 'Node.js', 'Express', 'Groq API', 'MySQL'],
        codelink: 'https://github.com/ky1229/AEGIS', 
        image: '/images/Aegis.JPG',
    },
    {
        title: 'Working Student Community Portal',
        description: 'Community portal for working students allowing them to monitor their schedules',
        tech: ['PHP', 'MqSQL'],
        codelink: 'https://github.com/ky1229/working-student-community-portal',
        image: '/images/working-student-portal.JPG',
    },
    {
        title: 'Library System',
        description: 'Simple Library System for books borrowing',
        tech: ['PHP', 'MqSQL', 'HTML', 'CSS', 'JavaScript'],
        codelink: 'https://github.com/ky1229/Library-System',
        image: '/images/library.JPG',
    },
    {
        title: 'Nevermore Coders Portfolio',
        description: 'Simple web based portfolio',
        tech: ['React', 'Vite'],
        codelink: 'https://nevermore-coders-portfolio.vercel.app/',
        image: '/images/nevermore.JPG'
    },
    {
        title: 'Cat-talk',
        description: 'Simple design for mobile application',
        tech: ['Figma'],
        designlink: 'https://www.figma.com/design/2hOC0BjuuqdLK3jKv9mEMH/Lab-4?node-id=0-1&p=f&t=Gm3zuyanNJdwwxpP-0',
        image: '/images/cat-talk-1-2.png',
    },
    {
        title: 'Study-Hub',
        description: 'Simple design for educational application',
        tech: ['Figma'],
        designlink: 'https://www.figma.com/proto/7K1fJEzyXIcltOh8xMSqtk/Lab-Act-5?node-id=25-265&starting-point-node-id=25%3A265',
        image: '/images/study-hub.png',
    },
    {
        title: 'Login',
        description: 'Simple login design',
        tech: ['Figma'],
        designlink: 'https://www.figma.com/design/4p2fq14fDF1xc7gaEGycDE/HCI-Lab-Act2?node-id=0-1&p=f&t=nU1JrW3fyHo3m6of-0',
        image: '/images/login.JPG',
    }
];

const artList =[
  {photo: '/images/water-ball.png', alt:'water-ball'},
  {photo: '/images/snow.png', alt:'snow'},
  {photo: '/images/clock.png', alt:'clock'},
  {photo: '/images/car.png', alt:'car'},
  {photo: '/images/cat.png', alt:'cat'},
  {photo: '/images/commander.png', alt:'commander'},
  {photo: '/images/dragon.png', alt:'dragon sleeping with the lamp'},
  {photo: '/images/fairy.png', alt:'fairy'},
  {photo: '/images/girl.png', alt:'girl'},
  {photo: '/images/gorgeus.png', alt:'male fairy'},
  {photo: '/images/man.png', alt:'man'},
  {photo: '/images/boy.png', alt:'boy'}
];

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? projectList.length - 1 : prev - 1));
  };
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === projectList.length - 1 ? 0 : prev + 1));
  };

  const getOffset = (idx) => {
    const total = projectList.length;
    let diff = idx - currentIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    
    <section
  id="projects"
  className="projects-section"
  style={{ '--ambient': `url("${projectList[currentIndex].image}")` }}
>
  <h2 className="section-title">PROJECTS</h2>

  <div className="carousel-stage">
    {projectList.map((project, idx) => {
      const offset = getOffset(idx);
      const style = {
        '--offset': offset,
        '--abs': Math.abs(offset),
        zIndex: 10 - Math.abs(offset),
        ...(project.image && {
          backgroundImage: `linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.2)), url("${project.image}")`,
        }),
      };

      return (
        <div
          key={project.title}
          className="project-card"
          style={style}
          aria-hidden={offset !== 0}
          onClick={() => offset !== 0 && setCurrentIndex(idx)}
        >
          <div className="card-top">
            {project.codelink && (
              <a href={project.codelink} target="_blank" rel="noopener noreferrer"
                 className="glass-pill" tabIndex={offset === 0 ? 0 : -1}>
                View Code
              </a>
            )}
            {project.designlink && (
              <a href={project.designlink} target="_blank" rel="noopener noreferrer"
                 className="glass-pill" tabIndex={offset === 0 ? 0 : -1}>
                View Design
              </a>
            )}
          </div>

          <div className="card-info glass">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-tags">
              {project.tech.map((item) => (
                <span key={item} className="tag">{item}</span>
              ))}
            </div>
          </div>
        </div>
      );
    })}
  </div>

  <div className="control-pill glass">
    <button onClick={prevSlide} className="pill-btn" aria-label="Previous project">&#10094;</button>
    <img className="pill-thumb" src={projectList[currentIndex].image} alt="" />
    <div className="pill-text" aria-live="polite">
      <strong>{projectList[currentIndex].title}</strong>
      <span>{currentIndex + 1} of {projectList.length}</span>
    </div>
    <button onClick={nextSlide} className="pill-btn" aria-label="Next project">&#10095;</button>
  </div>

  <h2 className="section-title">DIGITAL ARTS</h2>

<div className="art-panels" aria-label="Digital art gallery. Hover over or focus a panel to see the full piece.">
  {artList.map((item) => (
    <figure key={item.photo} className="art-panel" tabIndex={0}>
      <img src={item.photo} alt={item.alt} loading="lazy" />
      {item.title && <figcaption>{item.title}</figcaption>}
    </figure>
  ))}
</div>     
    </section>

  );
};
export default Projects;