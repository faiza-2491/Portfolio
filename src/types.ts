export interface Skill
{
    name: string;
    description?: String;
    index?: number;
}
export interface Project
{
    name: string;
    description: String;
    github: string;
    site: string;
    index?: number;
}
export interface Contact {
    linkedIn: string;
    email: String;
}
export interface Portfolio{
    skills: Skill[];
    projects: Project[];
    contact: Contact;
}