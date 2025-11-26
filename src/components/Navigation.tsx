import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Menu, X, Settings, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AdminPanel from "./AdminPanel";
import { useAuth } from "@/hooks/useAuth";
import { useAdmin } from "@/hooks/useAdmin";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ThemeToggle } from "./ThemeToggle";

const Navigation = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isAdmin } = useAdmin();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out successfully");
    navigate("/auth");
  };

  const handleAdminClick = () => {
    if (!user) {
      navigate("/auth");
      return;
    }
    setShowAdminPanel(true);
  };

  return (
    <>
      {showAdminPanel && <AdminPanel onClose={() => setShowAdminPanel(false)} />}

      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? "bg-card/80 backdrop-blur-lg border-b border-border shadow-lg" : ""
      }`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => scrollToSection("hero")}
              className="text-2xl font-bold text-gradient"
            >
              Portfolio
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => scrollToSection("uiux")}
                className="text-foreground hover:text-primary transition-colors"
              >
                UI/UX Design
              </button>
              <button 
                onClick={() => scrollToSection("websites")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Websites
              </button>
              <button 
                onClick={() => scrollToSection("apps")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Apps
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Contact
              </button>
              
              <div className="flex items-center gap-2">
                <ThemeToggle />
                {user ? (
                  <>
                    {isAdmin && (
                      <button
                        onClick={handleAdminClick}
                        className="p-2 hover:bg-secondary/50 rounded-lg transition-colors"
                        aria-label="Admin Settings"
                      >
                        <Settings className="h-5 w-5" />
                      </button>
                    )}
                    <button
                      onClick={handleSignOut}
                      className="p-2 hover:bg-secondary/50 rounded-lg transition-colors"
                      aria-label="Sign Out"
                    >
                      <LogOut className="h-5 w-5" />
                    </button>
                  </>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate("/auth")}
                  >
                    Sign In
                  </Button>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-secondary/50 rounded-lg transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden mt-4 py-4 border-t border-border animate-fade-in">
              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => scrollToSection("uiux")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  UI/UX Design
                </button>
                <button 
                  onClick={() => scrollToSection("websites")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  Websites
                </button>
                <button 
                  onClick={() => scrollToSection("apps")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  Apps
                </button>
                <button 
                  onClick={() => scrollToSection("contact")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  Contact
                </button>
                
                {user ? (
                  <>
                    {isAdmin && (
                      <button
                        onClick={handleAdminClick}
                        className="text-left text-foreground hover:text-primary transition-colors flex items-center gap-2"
                      >
                        <Settings className="h-5 w-5" />
                        Admin Panel
                      </button>
                    )}
                    <button
                      onClick={handleSignOut}
                      className="text-left text-foreground hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <LogOut className="h-5 w-5" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <Button
                    variant="outline"
                    onClick={() => navigate("/auth")}
                    className="w-full"
                  >
                    Sign In
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navigation;
