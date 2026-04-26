import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Bathiya Nethsara's portfolio of web development projects.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
