import { useState, useEffect } from "react";
import type { Project } from "../types";
import type { Portfolio } from "../types";
import ProjectCard from "./ProjectCard";

function Projects(){
    const [projects, setProjects] = useState<Project[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    // load project data from portfolio.json when coming to projects page
    useEffect(() => {
        let ignore = false;
        async function loadProjects(){
            try {
                let response = await fetch("/portfolio.json");
                if (!response.ok) {throw new Error("Error loading data")}
                if (!ignore){
                    let portfolioData:Portfolio = await response.json();
                    setProjects(portfolioData.projects);
                }
            }
            catch (error: any) {
                setError(error);
            }
        }
        loadProjects();
        // cleanup function
        return () => {ignore = true};
    }, [])

    return(
        <>
        <div className = "projects">
            <h1>My Projects</h1>
            {error ? <p>{error}</p>: <>
                <div className = "project-grid">
                    {projects?.map((project: Project, index) => (
                        <ProjectCard key = {project.name} name = {project.name} description = {project.description} github = {project.github} site = {project.site} index = {index}/>
                    ))}
                </div>
            </>}
        </div>
        <footer></footer>
        </>
    )
}

export default Projects