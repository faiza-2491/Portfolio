export interface Skill
{
    name: String;
    description?: String;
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