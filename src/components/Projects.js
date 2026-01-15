import ProjectCard from "./ProjectCard";
import "./Projects.css";

function Projects() {
    return (
        <section id="projects">
            <h2>Projects</h2>

            <div className="projects-container">
                <ProjectCard
                    title="Portfolio Website"
                    description="Personal portfolio built using React and CSS."

                    liveLink="https://jesima-react-portfolio.netlify.app/"
                    linkText="Live Demo"

                    githubLink="https://github.com/jesimabegam31/portfolio-jc"
                    
                    
                />
            <ProjectCard
                    title="To-Do App"
                    description="Task Management App build with React."

                    liveLink="https://jesima-to-do-app.netlify.app/"
                    linkText="Live Demo"

                    githubLink="https://github.com/jesimabegam31/todo-app"
                />
            <ProjectCard
                    title="weather App"
                    description="Weather app using API and React."

                    liveLink="https://jesima-weather-app.netlify.app/"
                    linkText="Live Demo"

                    githubLink="https://github.com/jesimabegam31/weather-app"
                />    
            
            </div>
        </section>
    );
}
export default Projects;