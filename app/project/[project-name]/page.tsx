import { notFound } from "next/navigation";
import { getProjects } from "@/data/projects";
import type { Metadata } from "next";
import ProjectDetailClient from "./ProjectDetailClient";

// Props type based on Next.js 13+ App Router conventions
type PageProps<T extends string = string> = {
  params: Promise<{ [key in Extract<T, `/${string}`> extends `/${infer R}` ? R : never]: string }>;
};

// We use "en" to generate the static routes and metadata because IDs are the same for both languages.
const staticProjects = getProjects("en");

export async function generateStaticParams() {
  return staticProjects.map((project) => ({
    "project-name": project.id,
  }));
}

export async function generateMetadata(
  props: { params: Promise<{ "project-name": string }> }
): Promise<Metadata> {
  const params = await props.params;
  const projectName = params["project-name"];
  const project = staticProjects.find((p) => p.id === projectName);

  if (!project) {
    return { title: "Project Not Found | Milon Holdings Ltd." };
  }

  return {
    title: `${project.name} | Milon Holdings Ltd.`,
    description: project.description,
    openGraph: {
      title: `${project.name} | Milon Holdings Ltd.`,
      description: project.description,
      images: [{ url: project.image }],
    },
  };
}

export default async function ProjectDetailPage(
  props: { params: Promise<{ "project-name": string }> }
) {
  const params = await props.params;
  const projectName = params["project-name"];

  return <ProjectDetailClient projectName={projectName} />;
}
