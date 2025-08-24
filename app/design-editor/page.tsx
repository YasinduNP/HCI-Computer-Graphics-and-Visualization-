"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDesignStore } from "@/stores/useDesignStore";
import {
  Save,
  Eye,
  Grid,
  Box,
  Lightbulb,
  Settings2,
  Plus,
  Move,
  RotateCcw,
  Palette,
  Ruler,
} from "lucide-react";
import { RoomForm } from "@/components/RoomForm";
import { FurnitureLibrary } from "@/components/FurnitureLibrary";
import { Canvas2D } from "@/components/Canvas2D";
import { Canvas3D } from "@/components/Canvas3D";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { ModeToggle } from "@/components/mode-toggle";

const DesignEditor = () => {
  const router = useRouter();
  const { toast } = useToast();
  const {
    currentDesign,
    viewMode,
    isShading,
    selectedFurniture,
    setViewMode,
    toggleShading,
    saveCurrentDesign,
  } = useDesignStore();

  const handleSave = () => {
    if (!currentDesign) {
      toast({
        title: "No Design",
        description: "Please create a design first.",
        variant: "destructive",
      });
      return;
    }

    saveCurrentDesign();
    toast({
      title: "Design Saved",
      description: `"${currentDesign.name}" has been saved successfully.`,
    });
  };

  const handlePreview = () => {
    if (!currentDesign) {
      toast({
        title: "No Design",
        description: "Please create a design first.",
        variant: "destructive",
      });
      return;
    }
    router.push("/preview");
  };

  if (!currentDesign) {
    return (
      <div className="h-full flex items-center justify-center">
        <Card className="card-professional max-w-md">
          <CardHeader>
            <CardTitle>No Design Selected</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Please create or load a design to start editing.
            </p>
            <Button onClick={() => router.push("/")} className="w-full">
              Go to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="h-screen flex">
      {/* Left Sidebar - Tools & Properties */}
      <div className="w-80 border-r border-border bg-card flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-foreground">{currentDesign.name}</h2>
            {/* <Badge variant="outline">{currentDesign.furniture.length} items</Badge> */}
            <ModeToggle />
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={handleSave}
              className="flex-1"
              variant="outline"
            >
              <Save className="w-4 h-4 mr-1" />
              Save
            </Button>
            <Button size="sm" onClick={handlePreview} variant="outline">
              <Eye className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Tools */}
        <div className="flex-1 overflow-y-auto">
          <Tabs defaultValue="room" className="w-full">
            <TabsList className="grid w-full grid-cols-3 m-4">
              <TabsTrigger value="room">Room</TabsTrigger>
              <TabsTrigger value="furniture">Furniture</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="room" className="px-4 pb-4">
              <Card className="card-professional">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Ruler className="w-4 h-4" />
                    Room Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RoomForm />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="furniture" className="px-4 pb-4">
              <Card className="card-professional">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Furniture Library
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FurnitureLibrary />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="px-4 pb-4">
              <div className="space-y-4">
                {/* View Controls */}
                <Card className="card-professional">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      View Mode
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant={viewMode === "2d" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setViewMode("2d")}
                        className="flex items-center gap-2"
                      >
                        <Grid className="w-4 h-4" />
                        2D
                      </Button>
                      <Button
                        variant={viewMode === "3d" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setViewMode("3d")}
                        className="flex items-center gap-2"
                      >
                        <Box className="w-4 h-4" />
                        3D
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Lighting Controls */}
                <Card className="card-professional">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="w-4 h-4" />
                      Lighting
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant={isShading ? "default" : "outline"}
                      size="sm"
                      onClick={toggleShading}
                      className="w-full"
                    >
                      {isShading ? "Disable" : "Enable"} Shading
                    </Button>
                  </CardContent>
                </Card>

                {/* Selection Info */}
                {selectedFurniture.length > 0 && (
                  <Card className="card-professional">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Settings2 className="w-4 h-4" />
                        Selection
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        {selectedFurniture.length} item(s) selected
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <Button size="sm" variant="outline">
                          <Move className="w-4 h-4 mr-1" />
                          Move
                        </Button>
                        <Button size="sm" variant="outline">
                          <RotateCcw className="w-4 h-4 mr-1" />
                          Rotate
                        </Button>
                        <Button size="sm" variant="outline">
                          <Palette className="w-4 h-4 mr-1" />
                          Color
                        </Button>
                        <Button size="sm" variant="outline">
                          <Settings2 className="w-4 h-4 mr-1" />
                          Props
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 bg-canvas-background relative">
        {/* Canvas Header */}
        <div className="absolute top-4 left-4 right-4 z-10">
          <div className="bg-background/95 backdrop-blur-sm border border-border rounded-lg px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant="secondary">
                {currentDesign.room.width}m × {currentDesign.room.length}m
              </Badge>
              <Badge variant="outline">{currentDesign.room.shape}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={viewMode === "2d" ? "default" : "ghost"}
                onClick={() => setViewMode("2d")}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant={viewMode === "3d" ? "default" : "ghost"}
                onClick={() => setViewMode("3d")}
              >
                <Box className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Canvas Content */}
        <div className="w-full h-full">
          {viewMode === "2d" ? <Canvas2D /> : <Canvas3D />}
        </div>
      </div>
    </div>
  );
};

export default DesignEditor;
