import type { Skill } from "../types";

function SkillCard({name, description}:Skill){
    return (
        <>
            <div className = "skill">
                <h3>{name}</h3>
                <p>{description}</p>
            </div>
        </>
    )
}

export default SkillCard