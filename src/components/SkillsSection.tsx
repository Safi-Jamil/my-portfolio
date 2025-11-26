import { Code, Palette, Database, Layout } from "lucide-react";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Design Tools",
      icon: Palette,
      skills: ["Figma", "Photoshop"],
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Frontend",
      icon: Layout,
      skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "React Native", "Next.js"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Backend",
      icon: Database,
      skills: ["Node.js", "Express.js", "MongoDB"],
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground text-lg">
            Tools and technologies I work with to create amazing digital experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="bg-card border border-border rounded-2xl p-8 hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {category.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg text-primary font-medium hover:bg-primary/20 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
