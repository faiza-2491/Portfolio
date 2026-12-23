export interface Skill
{
    skill: String;
    description?: String;
}
export interface Project
{
    name: String;
    description: String;
    github: string;
    site: string;
}

export interface Portfolio{
    skills: Skill[];
    projects: Project[];
}