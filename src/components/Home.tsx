import { useState, useEffect } from "react";
import type { Skill, Portfolio, Contact } from "../types";
import SkillCard from "./SkillCard";
import Contacts from "./Contacts";

function Home(){
    const [skills, setSkills] = useState<Skill[] | null>(null);
    const [contact, setContact] = useState<Contact | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isDark, setIsDark] = useState(false);
    
    // load project data from portfolio.json when coming to projects page
    useEffect(() => {
        let ignore = false;
        async function loadSkills(){
            try {
                let response = await fetch("/portfolio.json");
                if (!response.ok) {throw new Error("Error loading data")}
                if (!ignore){
                    let portfolioData:Portfolio = await response.json();
                    setSkills(portfolioData.skills);
                    setContact(portfolioData.contact);
                }
            }
            catch (error: any) {
                setError(error);
            }
        }
        loadSkills();
        // cleanup function
        return () => {ignore = true};
    }, [])


    // dark mode change
    useEffect(() => {
        if (isDark){
            document.body.classList.add("dark");
        }
        else{
            document.body.classList.remove("dark");
        }
    }, [isDark])

    // 
    function handleClick(){
        setIsDark(!isDark);
    }

    return(
        <>
            <div className = "home">
                <div className = "header">
                    <h1>Welcome!</h1>
                    <button onClick={handleClick}>{isDark ? "Light" : "Dark"} Mode</button>
                </div>
                <div className = "about">
                    <h2>About</h2>
                    <p>Hi! My name is Faiza Syed Rafi. I am a sophmore at Rutgers University majoring in Computer Science. I started learning about building acessible and responive website through Rutgers Blueprint and am continuing to grow and further my skills in frontend development. I hope to also begin learning more about and furthering skills in backend development as well! I am interested in learning how to build websites, apps, and deploying real-world projects, and learning more AI and how to use it efficently in today's world.</p>
                </div>
                <div className = "skills" id = "skills">
                    <h2>Skills</h2>
                    <div className = "skill-container">
                        {error ? <p>{error}</p> : skills?.map((skill, i) => (
                            <SkillCard key = {skill.name} name = {skill.name} description={skill.description} index = {i}/>
                        ))}
                    </div>
                </div>
                <Contacts linkedIn={contact?.linkedIn ?? ""} email={contact?.email ?? ""}/>
                <footer></footer>
            </div>
        </>
    )
}

export default Home