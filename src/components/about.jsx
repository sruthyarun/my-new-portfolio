
function About() {
  return (
    <section id="about">
      <div className="intro">
        <h1>Hi, I'm <span>Sruthy Arun</span></h1>
        <h3>Full Stack Developer</h3>
      </div>

      <article>
        <div className="ab-contain">
          <div className="about">
            <h2>About Me</h2>
            <h3>Hello, my name is Sruthy Arun</h3>

            <p id="ab-para">
              I am a passionate Postgraduate in Computer Science
              with a strong interest in Full Stack Development.
              I specialize in building dynamic and responsive web
              applications using modern technologies. I have
              hands-on experience in developing end-to-end
              projects, including designing user-friendly front-end
              interfaces and implementing efficient back-end logic.
              I am highly motivated to learn new technologies,
              solve real-world problems, and continuously improve
              my development skills.
            </p>
          </div>

          <div className="pic">
            <img
              id="pimg"
              src="/images/profilePic.jpg"
              alt="Sruthy Arun"
            />
          </div>
        </div>
      </article>
    </section>
  );
}

export default About;
