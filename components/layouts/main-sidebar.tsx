"use client";

import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "../ui/button";
import {
  BookAudio,
  Bookmark,
  Disc3,
  Folder,
  Heart,
  LibraryBig,
  ListMusic,
  Pin,
  Podcast,
  UserPen,
} from "lucide-react";

const navItems = [
  { title: "Pins", icon: Pin },
  { title: "Playlists", icon: ListMusic },
  { title: "Liked song", icon: Heart },
  { title: "Saves", icon: Bookmark },
  { title: "Albums", icon: Disc3 },
  { title: "Folders", icon: Folder },
  { title: "Podcasts", icon: Podcast },
  { title: "Audiobooks", icon: BookAudio },
  { title: "Artists", icon: UserPen },
];
export const MainSidebar = ({
  ...props
}: React.ComponentProps<typeof Sidebar>) => {
  const sidebar = useSidebar();

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="text-muted-foreground">
        <Button
          data-sidebar="trigger"
          data-slot="sidebar-trigger"
          className="flex justify-start"
          onClick={() => {
            sidebar.toggleSidebar();
          }}
          variant={"ghost"}
        >
          <LibraryBig />
          <span
            className={`text-base font-medium ${
              sidebar.open ? "show" : "hidden"
            }`}
          >
            My library
          </span>
        </Button>
      </SidebarHeader>
      <SidebarMenu className="ml-2">
        {navItems.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              tooltip={item.title}
              className="text-muted-foreground"
            >
              {item.icon && <item.icon />}
              <span>{item.title}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter />
    </Sidebar>
  );
};
