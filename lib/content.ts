import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ProjectStatus = "Completed" | "Processing" | "Failed";

export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  status?: ProjectStatus;
  featured?: boolean;
  demo?: string;
  content: string;
  link?: string;
  github?: string;
  generalPurpose?: string;
  myRole?: string;
}

export function getAllProjects(): Project[] {
  const dir = path.join(process.cwd(), "content", "projects");
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => matter(fs.readFileSync(path.join(dir, file), "utf8")))
    .map(({ data, content }) => ({
      content: content.trim(),
      featured: data.featured,
      demo: data.demo,
      id: data.id,
      title: data.title,
      description: data.description,
      techStack: data.techStack ?? [],
      status: data.status as ProjectStatus,
      link: data.link,
      github: data.github,
      generalPurpose: data.generalPurpose,
      myRole: data.myRole,
    }))
    .sort((a, b) => a.id - b.id);
}
