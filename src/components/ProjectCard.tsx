import type { Project } from "../types";

function ProjectCard({name, description, github, site, index}:Project)
{
    // make a href links have the appearance of buttons
    return (
        <>
        <div className = "project" style={{"--i": index} as React.CSSProperties}>
            <h2>{name}</h2>
            <p>{description}</p>
            <div>
                <a href = {github} target = "_blank" className = "ext-btn">Github</a>
                <a href = {site} target = "_blank" className = "ext-btn">Project Site</a>
            </div>
        </div>
        </>
    )
}

export default ProjectCard