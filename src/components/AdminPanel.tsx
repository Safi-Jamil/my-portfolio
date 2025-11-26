import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { X, Plus, Save, Trash2, Upload, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAdmin } from "@/hooks/useAdmin";
import { Project } from "@/hooks/useProjectsDB";

const AdminPanel = ({ onClose }: { onClose: () => void }) => {
  const { isAdmin, loading: adminLoading } = useAdmin();
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [activeTab, setActiveTab] = useState<"uiux" | "websites" | "apps">("uiux");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isAdmin) {
      loadProjects();
    }
  }, [isAdmin, activeTab]);

  const loadProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('category', activeTab)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProjects((data as Project[]) || []);
    } catch (error: any) {
      toast.error("Error loading projects: " + error.message);
    }
  };

  const uploadImage = async (file: File): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `${activeTab}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('project-images')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('project-images')
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isMain: boolean) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadImage(file);
      
      if (isMain) {
        setEditingProject({ ...editingProject, main_image: url });
      } else {
        const currentImages = editingProject?.additional_images || [];
        setEditingProject({
          ...editingProject,
          additional_images: [...currentImages, url]
        });
      }
      toast.success("Image uploaded successfully!");
    } catch (error: any) {
      toast.error("Error uploading image: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  const removeAdditionalImage = (index: number) => {
    const images = [...(editingProject?.additional_images || [])];
    images.splice(index, 1);
    setEditingProject({ ...editingProject, additional_images: images });
  };

  const addProject = () => {
    setEditingProject({
      title: "",
      description: "",
      category: activeTab,
      main_image: "",
      additional_images: [],
      external_link: ""
    });
  };

  const saveProject = async () => {
    if (!editingProject || !editingProject.title || !editingProject.description || !editingProject.main_image) {
      toast.error("Please fill in all required fields and upload a main image");
      return;
    }

    setSaving(true);
    try {
      const projectData = {
        title: editingProject.title,
        description: editingProject.description,
        category: activeTab,
        main_image: editingProject.main_image,
        additional_images: editingProject.additional_images || [],
        external_link: editingProject.external_link || null
      };

      if (editingProject.id) {
        const { error } = await supabase
          .from('projects')
          .update(projectData)
          .eq('id', editingProject.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('projects')
          .insert([projectData]);
        if (error) throw error;
      }

      toast.success("Project saved successfully!");
      setEditingProject(null);
      loadProjects();
    } catch (error: any) {
      toast.error("Error saving project: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteProject = async (id: string) => {
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success("Project deleted!");
      loadProjects();
    } catch (error: any) {
      toast.error("Error deleting project: " + error.message);
    }
  };

  if (adminLoading) {
    return (
      <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Access Denied</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">You don't have admin access.</p>
            <Button onClick={onClose}>Close</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const ProjectList = ({ projects }: { projects: Project[] }) => (
    <div className="space-y-4">
      <Button onClick={addProject} className="w-full">
        <Plus className="mr-2 h-4 w-4" />
        Add New Project
      </Button>
      
      {projects.map(project => (
        <Card key={project.id} className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <img 
                src={project.main_image} 
                alt={project.title}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{project.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
              </div>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setEditingProject(project)}
                >
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="destructive"
                  onClick={() => deleteProject(project.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="container max-w-6xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gradient">Admin Panel</h1>
          <Button variant="ghost" onClick={onClose}>
            <X className="h-6 w-6" />
          </Button>
        </div>

        {editingProject ? (
          <Card className="animate-scale-in">
            <CardHeader>
              <CardTitle>{editingProject.id ? "Edit Project" : "New Project"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Title *</label>
                <Input
                  value={editingProject.title || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  placeholder="Project title"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium">Description *</label>
                <Textarea
                  value={editingProject.description || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                  placeholder="Project description"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium">Main Image *</label>
                <div className="flex gap-2">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, true)}
                    disabled={uploading}
                  />
                  {uploading && <Loader2 className="h-4 w-4 animate-spin" />}
                </div>
                {editingProject.main_image && (
                  <img 
                    src={editingProject.main_image} 
                    alt="Main" 
                    className="mt-2 w-32 h-32 object-cover rounded"
                  />
                )}
              </div>
              
              <div>
                <label className="text-sm font-medium">Additional Images</label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, false)}
                  disabled={uploading}
                />
                {editingProject.additional_images && editingProject.additional_images.length > 0 && (
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {editingProject.additional_images.map((img, idx) => (
                      <div key={idx} className="relative group">
                        <img src={img} alt={`Additional ${idx}`} className="w-full h-20 object-cover rounded" />
                        <Button
                          size="sm"
                          variant="destructive"
                          className="absolute top-1 right-1 h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                          onClick={() => removeAdditionalImage(idx)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div>
                <label className="text-sm font-medium">External Link (optional)</label>
                <Input
                  value={editingProject.external_link || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, external_link: e.target.value })}
                  placeholder="https://example.com"
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={saveProject} className="flex-1" disabled={saving || uploading}>
                  {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                  Save Project
                </Button>
                <Button variant="outline" onClick={() => setEditingProject(null)} disabled={saving}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="uiux">UI/UX Designs</TabsTrigger>
              <TabsTrigger value="websites">Websites</TabsTrigger>
              <TabsTrigger value="apps">Apps</TabsTrigger>
            </TabsList>

            <TabsContent value="uiux" className="mt-6">
              <ProjectList projects={projects} />
            </TabsContent>

            <TabsContent value="websites" className="mt-6">
              <ProjectList projects={projects} />
            </TabsContent>

            <TabsContent value="apps" className="mt-6">
              <ProjectList projects={projects} />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
