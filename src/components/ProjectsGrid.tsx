import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard, { Project } from "./ProjectCard";
import { Button } from "./ui/button";

const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "A full-featured online store with cart, checkout, and admin dashboard",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    category: "Web App",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com"
  },
  {
    id: "2",
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    tags: ["React", "Firebase", "TailwindCSS"],
    category: "Web App",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com"
  },
  {
    id: "3",
    title: "Weather Dashboard",
    description: "Beautiful weather app with forecasts and interactive maps",
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&q=80",
    tags: ["React", "API Integration", "Charts"],
    category: "Dashboard",
    liveUrl: "https://example.com"
  },
  {
    id: "4",
    title: "Portfolio CMS",
    description: "Headless CMS for managing portfolio content with ease",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    tags: ["Next.js", "Sanity", "TypeScript"],
    category: "CMS",
    githubUrl: "https://github.com"
  },
  {
    id: "5",
    title: "Social Media Dashboard",
    description: "Analytics dashboard for tracking social media metrics",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["React", "D3.js", "REST API"],
    category: "Dashboard",
    liveUrl: "https://example.com"
  },
  {
    id: "6",
    title: "Blog Platform",
    description: "Modern blogging platform with markdown support and SEO optimization",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
    tags: ["Next.js", "MDX", "Vercel"],
    category: "Web App",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com"
  }
];

export default function ProjectsGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  
  const categories = ["All", ...Array.from(new Set(MOCK_PROJECTS.map(p => p.category)))];
  
  const filteredProjects = selectedCategory === "All" 
    ? MOCK_PROJECTS 
    : MOCK_PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A selection of my recent work showcasing various technologies and design approaches
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="transition-all"
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}