import { useState, useEffect } from 'react'
import axios from "axios";
function Projects() {
  const [projects, setProjects] = useState([]);
  useEffect(() => {

    axios.get("https://my-portfolio-backend-7p3t.onrender.com/api/portfolio/projects")
      .then((response) => {
        setProjects(response.data.projects);
        console.log("Projects fetched successfully:", response.data);
      })
      .catch((error) => {
        console.error("Error fetching projects:", error);
      });
  }, []);

  return (
    < section className="section" id="projects" >

      <h2>My <span>Projects</span></h2>

      <div className="projects-container">

        {projects.map((project) => (
          <div className="project-card" key={project.title}>

            <img
              src={`https://my-portfolio-backend-7p3t.onrender.com/uploads${project.imageUrl}`}
              alt={project.title}
            />
            {console.log("Project Image URL:", `https://my-portfolio-backend-7p3t.onrender.com${project.imageUrl}`)}
            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <p className="tech">
                <strong>Technologies:</strong> {project.technologies.join(", ")}
              </p>

              <p>Website: <a href={project.webUrl} target="_blank" rel="noopener noreferrer">{project.webUrl}</a></p>
            </div>

          </div>
        ))}

      </div>

    </section >
  );
}

export default Projects;
