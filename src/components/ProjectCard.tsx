import { useState, useEffect } from "react";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  images?: string[];
  link?: string;
  onClick: () => void;
}

const ProjectCard = ({ title, description, image, images, link, onClick }: ProjectCardProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const allImages = images && images.length > 0 ? [image, ...images] : [image];
  const hasMultipleImages = allImages.length > 1;

  useEffect(() => {
    if (!hasMultipleImages) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
    }, 3000); // Switch every 3 seconds

    return () => clearInterval(interval);
  }, [hasMultipleImages, allImages.length]);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  return (
    <Card className="group overflow-hidden hover-lift cursor-pointer h-full flex flex-col" onClick={onClick}>
      <div className="relative h-64 overflow-hidden flex-shrink-0 bg-muted flex items-center justify-center">
        <img
          src={allImages[currentImageIndex]}
          alt={`${title} - Image ${currentImageIndex + 1}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
        />
        {hasMultipleImages && (
          <>
            <Button
              size="icon"
              variant="secondary"
              className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={prevImage}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={nextImage}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {allImages.map((_, idx) => (
                <div
                  key={idx}
                  className="relative w-12 h-1 rounded-full bg-white/30 overflow-hidden"
                >
                  <div
                    className={`absolute inset-0 bg-primary rounded-full origin-left transition-transform ${
                      idx === currentImageIndex ? "animate-progress" : idx < currentImageIndex ? "scale-x-100" : "scale-x-0"
                    }`}
                    style={{
                      transform: idx < currentImageIndex ? "scaleX(1)" : "scaleX(0)"
                    }}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <CardContent className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors line-clamp-1">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2 flex-1">{description}</p>
        {link && (
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            asChild
            onClick={(e) => e.stopPropagation()}
          >
            <a href={link} target="_blank" rel="noopener noreferrer">
              View Live <ExternalLink className="ml-2 h-3 w-3" />
            </a>
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
