import type React from "react";
import { useState, useEffect } from "react";
import type { Skill } from "../types";
import { useLocation } from "react-router";
function SkillCard({name, description, index}:Skill){
    const { pathname } = useLocation();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(()=>{
        const skills = document.querySelector(".skills");
        if (!skills) return;

        function whileScrolling(entries: any){
            entries.forEach((entry: any) => {
                if (entry.target.id === "skills")
                {
                    if (entry.isIntersecting){
                        setIsVisible(true);
                    }
                    else {
                        setIsVisible(false);
                    }
                }
                else {
                    setIsVisible(false);
                }
            });
        }
        const observer = new IntersectionObserver((entries) => whileScrolling(entries), {rootMargin:  '-30% 0px -30% 0px', threshold: 0});
        observer.observe(skills);

        return () => observer.disconnect();
    }, [pathname])

    return (
        <>
            <div className={`skill${isVisible ? " slide" : ""}`} style={{"--i": index} as React.CSSProperties}>
                <h3>{name}</h3>
                <p>{description}</p>
            </div>
        </>
    )
}

export default SkillCard