import { useState } from "react";
import ProjectCard from "../ProjectCard";
import ProjectModal from "../ProjectModal";
import { websitesProjects } from "@/data/projectsData";

const WebsitesSection = () => {
  const projects = websitesProjects;
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="websites" className="py-24 px-6 bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold mb-4 text-gradient">Websites</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Responsive and performant web experiences
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProjectCard
                title={project.title}
                description={project.description}
                image={project.main_image}
                images={project.additional_images}
                link={project.external_link}
                onClick={() => setSelectedProject(project)}
              />
            </div>
          ))}
        </div>
      </div>
      
      {selectedProject && (
        <ProjectModal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject.title}
          description={selectedProject.description}
          images={[selectedProject.main_image, ...(selectedProject.additional_images || [])]}
          link={selectedProject.external_link}
        />
      )}
    </section>
  );
};

export default WebsitesSection;
