// src/app/(app)/resources/page.tsx
import Header from "@/components/dashboard/Header";
import ResourceCard from "@/components/resources/ResourceCard";
import {
  faReact,
  faJsSquare,
  faCss3Alt,
} from "@fortawesome/free-brands-svg-icons";
import { faBrain, faPalette } from "@fortawesome/free-solid-svg-icons";

const resources = {
  core: [
    {
      title: "Next.js",
      description: "The React framework for production.",
      icon: faReact,
      href: "https://nextjs.org/docs",
    },
    {
      title: "Tailwind CSS",
      description: "A utility-first CSS framework for rapid UI development.",
      icon: faCss3Alt,
      href: "https://tailwindcss.com/docs",
    },
    {
      title: "TypeScript",
      description:
        "Strongly typed programming language that builds on JavaScript.",
      icon: faJsSquare,
      href: "https://www.typescriptlang.org/docs/",
    },
  ],
  ai: [
    {
      title: "Google Gemini",
      description: "The official documentation for the Gemini API.",
      icon: faBrain,
      href: "https://ai.google.dev/docs",
    },
  ],
  design: [
    {
      title: "Figma",
      description: "A collaborative interface design tool.",
      icon: faPalette,
      href: "https://www.figma.com/",
    },
  ],
};

export default function ResourcesPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Header userName="Amanda" title="Developer Resources" />
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold mb-4">Core Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.core.map((resource) => (
              <ResourceCard key={resource.title} {...resource} />
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-4">AI & APIs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.ai.map((resource) => (
              <ResourceCard key={resource.title} {...resource} />
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-4">UI/UX Design</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.design.map((resource) => (
              <ResourceCard key={resource.title} {...resource} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
