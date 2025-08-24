"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useDesignStore } from "@/stores/useDesignStore";
import { useAuthStore } from "@/stores/useAuthStore";
import {
  Plus,
  Search,
  Calendar,
  Palette,
  Trash2,
  Edit,
  Eye,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";


const Dashboard = () => {
  const router = useRouter();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [newDesignName, setNewDesignName] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const { savedDesigns, createNewDesign, deleteDesign, loadDesign } =
    useDesignStore();
  const { designer } = useAuthStore();

  const filteredDesigns = savedDesigns.filter((design) =>
    design.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateDesign = async () => {
    if (!newDesignName.trim()) return;

    setIsCreating(true);
    try {
      createNewDesign(newDesignName.trim());
      setNewDesignName("");
      toast({
        title: "Design Created",
        description: `"${newDesignName}" has been created successfully.`,
      });
      router.push("/design-editor");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create design.",
        variant: "destructive",
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteDesign = (designId: string, designName: string) => {
    deleteDesign(designId);
    toast({
      title: "Design Deleted",
      description: `"${designName}" has been deleted.`,
    });
  };

  const handleLoadDesign = (designId: string) => {
    loadDesign(designId);
    router.push("/design-editor");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Welcome back, {designer?.name}
        </h1>
        <p className="text-muted-foreground">
          Manage your furniture designs and create new spaces for your clients.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="card-professional">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5 text-accent" />
              New Design
            </CardTitle>
            <CardDescription>
              Start a fresh furniture design project
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full btn-accent">Create Design</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Design</DialogTitle>
                  <DialogDescription>
                    Enter a name for your new furniture design project.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="design-name">Design Name</Label>
                    <Input
                      id="design-name"
                      value={newDesignName}
                      onChange={(e) => setNewDesignName(e.target.value)}
                      placeholder="e.g., Living Room Modern"
                      className="input-professional"
                    />
                  </div>
                  <Button
                    onClick={handleCreateDesign}
                    disabled={!newDesignName.trim() || isCreating}
                    className="w-full btn-hero"
                  >
                    {isCreating ? "Creating..." : "Create Design"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        <Card className="card-professional">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-primary" />
              Recent Designs
            </CardTitle>
            <CardDescription>Quick access to your latest work</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {savedDesigns.length}
            </div>
            <p className="text-sm text-muted-foreground">
              Total designs created
            </p>
          </CardContent>
        </Card>

        <Card className="card-professional">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-success" />
              This Week
            </CardTitle>
            <CardDescription>Designs created this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {savedDesigns.filter((d) => {
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return new Date(d.createdAt) > weekAgo;
              }).length}
            </div>
            <p className="text-sm text-muted-foreground">New designs</p>
          </CardContent>
        </Card>
      </div>

      {/* Designs List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">
            Your Designs
          </h2>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search designs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64 input-professional"
              />
            </div>
          </div>
        </div>

        {filteredDesigns.length === 0 ? (
          <Card className="card-professional">
            <CardContent className="text-center py-12">
              <Palette className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                {searchTerm ? "No designs found" : "No designs yet"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm
                  ? "Try adjusting your search terms"
                  : "Create your first furniture design to get started"}
              </p>
              {!searchTerm && (
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="btn-accent">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Your First Design
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create New Design</DialogTitle>
                      <DialogDescription>
                        Enter a name for your new furniture design project.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="design-name-2">Design Name</Label>
                        <Input
                          id="design-name-2"
                          value={newDesignName}
                          onChange={(e) => setNewDesignName(e.target.value)}
                          placeholder="e.g., Living Room Modern"
                          className="input-professional"
                        />
                      </div>
                      <Button
                        onClick={handleCreateDesign}
                        disabled={!newDesignName.trim() || isCreating}
                        className="w-full btn-hero"
                      >
                        {isCreating ? "Creating..." : "Create Design"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDesigns.map((design) => (
              <Card key={design.id} className="card-professional group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{design.name}</CardTitle>
                      <CardDescription>
                        {design.room.width}m × {design.room.length}m room
                      </CardDescription>
                    </div>
                    <Badge variant="secondary">
                      {design.furniture.length} items
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      <div>Shape: {design.room.shape}</div>
                      <div>Height: {design.room.height}m</div>
                      <div>
                        Created:{" "}
                        {new Date(design.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleLoadDesign(design.id)}
                        className="flex-1"
                        variant="outline"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          loadDesign(design.id);
                          router.push("/preview");
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleDeleteDesign(design.id, design.name)
                        }
                        className="text-destructive hover:text-destructive-foreground hover:bg-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
