"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";

import { Button } from "@/components/ui/button";
import { 
  Home, 
  PaintBucket, 
  FolderOpen, 
  Settings, 
  LogOut,
  Palette,
  Box
} from "lucide-react";

import { useAuthStore } from "@/stores/useAuthStore";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ModeToggle } from "./mode-toggle";

const navigationItems = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Design Editor", url: "/editor", icon: Palette },
  { title: "My Designs", url: "/designs", icon: FolderOpen },
  { title: "3D Preview", url: "/preview", icon: Box },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { designer, logout } = useAuthStore();
  const pathname = usePathname();

  const getNavClass = (url: string) =>
    pathname === url
      ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium"
      : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground";

  return (
    <Sidebar className="w-64">
      {/* Header */}
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-3 p-4">
          <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <PaintBucket className="w-4 h-4 text-sidebar-primary-foreground" />
            <ModeToggle/>
          </div>
          <div>
            <h2 className="font-bold text-sidebar-foreground">Design Studio</h2>
            <p className="text-xs text-sidebar-foreground/70">
              Furniture Designer
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url} className={getNavClass(item.url)}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="border-t border-sidebar-border">
        <div className="p-4">
          {designer && (
            <div className="mb-4">
              <div className="flex items-center gap-3">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground text-xs">
                    {designer.name
                      .split(" ")
                      .map((n: string) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm font-medium text-sidebar-foreground">
                    {designer.name}
                  </p>
                  <p className="text-xs text-sidebar-foreground/70">
                    {designer.email}
                  </p>
                </div>
              </div>
            </div>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="w-full justify-start hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <LogOut className="w-4 h-4" />
            <span className="ml-2">Sign Out</span>
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
