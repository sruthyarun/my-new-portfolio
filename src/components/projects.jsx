
function Projects() {
  return (
    <section id="projects">
      <h2>My Projects</h2>

      <article>
        <div className="projects">

          <div className="project1">
            <h3>Project 1: Kidzine</h3>

            <img
              className="propic"
              src="/images/kidzine.jpg"
              alt="Kidzine project"
            />

            <p>
              This project presents a Kids Entertainment Website
              developed to provide a safe and interactive online
              platform for children.
            </p>

            <p>
              Frontend: HTML, CSS, JavaScript<br />
              Backend: ASP.NET (C#)<br />
              Database: SQL Server
            </p>
          </div>

          <div className="project2">
            <h3>Project 2: Recruitment Website</h3>

            <img
              className="propic"
              src="/images/recruit.jpg"
              alt="Recruitment project"
            />

            <p>
              This project presents a Recruitment Website
              developed using PHP to simplify and streamline
              the hiring process for both job seekers and employers.
            </p>

            <p>
              Frontend: HTML, CSS, JavaScript<br />
              Backend: PHP<br />
              Database: MySQL
            </p>
          </div>

        </div>
      </article>
    </section>
  );
}

export default Projects;
