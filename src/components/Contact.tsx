import { Mail, ExternalLink, Linkedin, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

const Contact = () => {
  const socialLinks = [
    {
      name: "Upwork",
      url: "https://www.upwork.com/freelancers/~010a475ab1e0ff505e?mp_source=share",
      icon: ExternalLink,
      color: "hover:text-green-500",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/malik-safi-ullah-jamil-302139379",
      icon: Linkedin,
      color: "hover:text-blue-500",
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/923321539114",
      icon: MessageCircle,
      color: "hover:text-green-400",
    },
  ];

  return (
    <section id="contact" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient animate-fade-in">
          Let's Work Together
        </h2>
        <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Have a project in mind? I'm always open to discussing new opportunities and creative ideas.
        </p>
        
        <div className="flex flex-col items-center gap-8">
          <Button
            size="lg"
            onClick={() => window.location.href = "mailto:safi12345jamil@gmail.com"}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <Mail className="mr-2 h-5 w-5" />
            Send me an email
          </Button>
          
          <div className="flex flex-wrap justify-center gap-6 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl bg-card border border-border hover:border-primary transition-all hover:-translate-y-1 ${link.color} group`}
                >
                  <Icon className="h-8 w-8 transition-transform group-hover:scale-110" />
                  <span className="text-sm font-medium">{link.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
