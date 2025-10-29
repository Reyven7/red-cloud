import React from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export const SearchForm = ({ ...props }: React.ComponentProps<"form">) => {
  return (
    <form {...props}>
      <div className="relative">
        <Input
          id="search"
          placeholder="Search..."
          className="pl-8 border-none"
        />
        <Search className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
      </div>
    </form>
  );
};
