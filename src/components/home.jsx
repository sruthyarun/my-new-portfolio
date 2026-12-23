
function Home() {
    return (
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
    );
}

export default Home;
