
function Skills() {
    const skills = [
        "HTML", "CSS3", "JavaScript",
        "React.js", "Node.js", "Express.js",
        "MongoDB", "Bootstrap", "Git & GitHub"
    ];

    return (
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

    );
}

export default Skills;
