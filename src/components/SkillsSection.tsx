import { motion } from "framer-motion";
import { Badge } from "./ui/badge";
import { Code2, Database, Layout, Server, Smartphone, Zap } from "lucide-react";

interface Skill {
  name: string;
  icon: React.ReactNode;
  skills: string[];
}

const SKILLS: Skill[] = [
  {
    name: "Frontend",
    icon: <Layout className="w-6 h-6" />,
    skills: ["React", "TypeScript", "TailwindCSS", "Next.js", "Framer Motion"]
  },
  {
    name: "Backend",
    icon: <Server className="w-6 h-6" />,
    skills: ["Node.js", "Express", "PostgreSQL", "REST APIs", "GraphQL"]
  },
  {
    name: "Database",
    icon: <Database className="w-6 h-6" />,
    skills: ["MongoDB", "PostgreSQL", "Redis", "Supabase", "Prisma"]
  },
  {
    name: "Tools & Others",
    icon: <Code2 className="w-6 h-6" />,
    skills: ["Git", "Docker", "AWS", "CI/CD", "Testing"]
  },
  {
    name: "Mobile",
    icon: <Smartphone className="w-6 h-6" />,
    skills: ["React Native", "Expo", "iOS", "Android", "PWA"]
  },
  {
    name: "Performance",
    icon: <Zap className="w-6 h-6" />,
    skills: ["Optimization", "SEO", "Accessibility", "Web Vitals", "Caching"]
  }
];

export default function SkillsSection() {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-card p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  className="p-3 bg-primary/10 rounded-lg text-primary"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {skillGroup.icon}
                </motion.div>
                <h3 className="text-xl font-semibold">{skillGroup.name}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {skillGroup.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Badge variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}