export interface Skill
{
    name: string;
    description?: String;
    index?: number;
}
export interface Project
{
    name: String;
    description: String;
    github: string;
    site: string;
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