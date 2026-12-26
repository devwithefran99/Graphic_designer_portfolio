import About from "@/components/About";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/work/Work";
import WorkWith from "@/components/work/WorkWith";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import VisitTracker from "@/components/VisitTracker";
import { CATEGORY_NAMES } from "@/lib/categories";
import { listClients } from "@/lib/clients";
import { listPublishedProjects } from "@/lib/projects";
import { listResume } from "@/lib/resume";
import { listServices } from "@/lib/services";
import { getSettings } from "@/lib/settings";

// The page is cached and rebuilt at most once a minute. Saving, publishing or
// deleting content in the dashboard also calls revalidatePath("/"), so changes
// show up right away, while visitors no longer hit MongoDB every time.
export const revalidate = 60;

export default async function Page() {
  const [projects, clients, services, resume, settings] = await Promise.all([
    listPublishedProjects(),
    listClients(),
    listServices(),
    listResume(),
    getSettings(),
  ]);

  const experiences = resume
    .filter((entry) => entry.kind === "experience")
    .map(({ title, org, period, location }) => ({
      position: title,
      company: org,
      period,
      location,
    }));

  const education = resume
    .filter((entry) => entry.kind === "education")
    .map(({ title, org, period, location }) => ({
      title,
      institution: org,
      year: period,
      location,
    }));

  return (
    <div>
      <VisitTracker />
      <Hero />
      <Work projects={projects} categories={CATEGORY_NAMES} />
      <WorkWith clients={clients} />
      <Services services={services} />
      <About
        contactEmail={settings.contactEmail}
        location={settings.location}
      />
      <Resume education={education} experiences={experiences} />
      <Contact
        contactEmail={settings.contactEmail}
        location={settings.location}
      />
    </div>
  );
}