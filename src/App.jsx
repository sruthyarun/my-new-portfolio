
import "./App.css";

function App() {
  const skills = [
    "HTML", "CSS3", "JavaScript",
    "React.js", "Node.js", "Express.js",
    "MongoDB", "Bootstrap", "Git & GitHub"
  ];

  const projects = [
    {
      title: "Kidzine",
      image: "/images/kidzine.jpg",
      description:
        "A Kids Entertainment Website developed to provide a safe and interactive online platform for children.",
      tech: "HTML, CSS, JavaScript, ASP.NET, SQL Server"
    },
    {
      title: "Recruitment Website",
      image: "/images/recruit.jpg",
      description:
        "A Recruitment Website developed using PHP to simplify the hiring process for job seekers and employers.",
      tech: "HTML, CSS, JavaScript, PHP, MySQL"
    }, {
      title: "Blood Donation System",
      image: "/images/blood.jpg",
      description:
        "A Blood Donation System developed to facilitate the process of connecting donors with recipients.",
      tech: "HTML, CSS3, JavaScript, MERN Stack (MongoDB, Express.js, React.js, Node.js)"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting me!");
  };

  return (
    <div className="portfolio">

      {/* Navigation */}
      <header className="header">
        <a href="#home" className="logo">
          <span></span>
        </a>

        <nav className="navbar">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Home */}
      <section className="home" id="home">

        <div className="home-content">

          <div className="role-badge">
            Full Stack Developer
          </div>

          <h1>
            Sruthy <span>Arun</span>
          </h1>

          <p>
            Computer Science postgraduate and aspiring MERN Stack
            Developer passionate about creating modern, responsive
            and user-friendly web applications. Eager to learn new
            technologies and build real-world projects.
          </p>


          <div className="social-links">
            <a href="https://github.com/sruthyarun" target="_blank" rel="noreferrer">GH</a>
            <a href="https://www.linkedin.com/in/sruthyms/" target="_blank" rel="noreferrer">in</a>
            <a href="mailto:sruthymsasindran@gmail.com">@</a>
          </div>


        </div>

        <div className="home-image">
          <div className="profile-circle">
            <img
              src="/images/profilePic.jpg"
              alt="Sruthy Arun"
            />
          </div>
        </div>

      </section >

      {/* About */}
      < section className="section about" id="about" >

        <h2>About <span>Me</span></h2>

        <div className="section-content">
          <p>
            Hello, my name is Sruthy Arun. I am a passionate
            Postgraduate in Computer Science with a strong interest
            in Full Stack Development. I specialize in building
            dynamic and responsive web applications using modern
            technologies. I have hands-on experience in developing
            end-to-end projects, including designing user-friendly
            front-end interfaces and implementing efficient
            back-end logic. I am highly motivated to learn new
            technologies, solve real-world problems, and
            continuously improve my development skills.
          </p>
        </div>

      </section >

      {/* Skills */}
      < section className="section" id="skills" >

        <h2>My <span>Skills</span></h2>

        <div className="skills-container">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>

      </section >

      {/* Projects */}
      < section className="section" id="projects" >

        <h2>My <span>Projects</span></h2>

        <div className="projects-container">

          {projects.map((project) => (
            <div className="project-card" key={project.title}>

              <img
                src={project.image}
                alt={project.title}
              />

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <p className="tech">
                  <strong>Technologies:</strong> {project.tech}
                </p>

              </div>

            </div>
          ))}

        </div>

      </section >

      {/* Contact */}
      < section className="section" id="contact" >

        <h2>Contact <span>Me</span></h2>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            placeholder="Subject"
            required
          />

          <textarea
            placeholder="Your Message"
            required
          />

          <button type="submit" className="btn primary-btn">
            Send Message
          </button>

        </form>
      </section >

      <footer>
        © 2026 Sruthy Arun. All Rights Reserved.
      </footer>

    </div >
  );
}

export default App;
