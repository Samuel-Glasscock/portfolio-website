import Container from "@/app/components/container";
import ProjectsSection from "@/app/components/projects-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software projects including a system design simulator (CS Capstone), an STS Thesis on DAO governance, and web, IoT and automation work.",
  alternates: { canonical: "/projects" },
  openGraph: {
    url: "/projects",
    title: "Projects | Samuel Glasscock",
    description:
      "Projects with their stack, source code and papers.",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Container>
        <h1 className="pt-12 pb-9">Projects</h1>
      </Container>
      <ProjectsSection featuredOnly={false} showHeader={false} />
    </>
  );
}