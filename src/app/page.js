import About from "@/components/About";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/work/Work";
import WorkWith from "@/components/work/WorkWith";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import { listPublishedProjects } from "@/lib/projects";

// Projects are edited from the admin dashboard, so read them fresh on request.
export const dynamic = "force-dynamic";

export default async function Page() {
  const projects = await listPublishedProjects();
  const categories = [
    ...new Set(projects.map((project) => project.category).filter(Boolean)),
  ];

  return (
    <div>
      <Hero />
      <Work projects={projects} categories={categories} />
      <WorkWith />
      <Services />
      <About />
      <Resume />
      <Contact />
    </div>
  );
}
