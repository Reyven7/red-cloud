import { Bell, Home, Settings, Stars, Users } from "lucide-react";
import { Button } from "../ui/button";
import { SearchForm } from "../forms/search-form";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const SiteHeader = () => {
  return (
    <header className="w-full p-1">
      <div className="flex justify-between text-muted-foreground">
        {/* Navigation */}
        <div className="flex gap-2">
          <Button variant="ghost" className="w-36 flex justify-start">
            <Home />
            <span>Home</span>
          </Button>
          <Button variant="ghost" className="w-36 flex justify-start">
            <Stars />
            <span>Discover</span>
          </Button>
          <SearchForm className="w-2xs" />
        </div>

        {/* Actions and account */}
        <div className="flex gap-2 mr-2">
          <Button size="icon" variant={"ghost"}>
            <Bell />
          </Button>
          <Button size="icon" variant={"ghost"}>
            <Users />
          </Button>
          <Button size="icon" variant={"ghost"}>
            <Settings />
          </Button>
          <Avatar>
            <AvatarImage
              src="https://i.pinimg.com/736x/ed/75/91/ed7591aceff44b86dcd138f018c32dcd.jpg"
              className="object-cover w-full h-full"
            />
            <AvatarFallback />
          </Avatar>
        </div>
      </div>
    </header>
  );
};
